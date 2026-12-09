import { erp } from './erp'
import { payments } from './payments'
import { send } from './notify'
import { call, rid, ServiceError, type Channel } from './api'
import { accountPhone } from './identity'
import { makeRef } from '@/stores/refs'
import { useTransactions, type PayMethod, type Transaction } from '@/stores/useTransactions'
import { useAudit } from '@/stores/useAudit'

/**
 * The transaction flows every channel shares: start a checkout, take the payment outcome, settle
 * with the ERP. Only a settled transaction has a receipt number; a pending one never claims to.
 */
type NewTx = Omit<Transaction, 'ref' | 'status' | 'history' | 'correlationId' | 'createdAt' | 'currency'>

const PREFIX = { donation: 'DON', 'cci-new': 'CCN', 'cci-renew': 'CCR' } as const
let checkoutQueue = Promise.resolve()

function inCheckout<T>(run: () => Promise<T>): Promise<T> {
  if (navigator.locks) return navigator.locks.request('khcf-demo:checkout', run).then((value) => value)
  const next = checkoutQueue.then(run)
  checkoutQueue = next.then(() => {}, () => {})
  return next
}

export function useFlows() {
  const { add, advance, byRef, refresh } = useTransactions()
  const { record } = useAudit()

  function start(input: NewTx) {
    const now = new Date().toISOString()
    refresh()
    let ref: string
    do {
      ref = makeRef(PREFIX[input.type])
    } while (byRef(ref))
    return add({
      ...input,
      ref,
      currency: 'JOD',
      status: 'initiated',
      correlationId: rid('corr'),
      createdAt: now,
      history: [{ at: now, status: 'initiated', note: { ar: 'بدأت المعاملة', en: 'Checkout started' }, by: input.channel }],
    })
  }

  function current(ref: string) {
    refresh()
    const tx = byRef(ref)
    if (!tx) throw new ServiceError('PAYMENT_STATE', 'Transaction not found.')
    return tx
  }

  /** Opens the chosen payment channel for a transaction. */
  const pay = (ref: string, method: PayMethod) => inCheckout(async () => {
    const tx = current(ref)
    if (tx.status === 'initiated' && tx.payMethod) return tx
    if (tx.status !== 'initiated' && tx.status !== 'failed') return tx
    if (tx.frequency === 'monthly' && method !== 'card') throw new ServiceError('PAYMENT_STATE', 'Monthly giving requires a card checkout.')
    const opts = { correlationId: tx.correlationId, channel: tx.channel }
    const session = await payments.createSession(tx, method, opts)
    if (method === 'efawateercom' && 'billNo' in session) {
      return advance(ref, 'pending', {
        ar: `صدرت الفاتورة ${session.billNo} وبانتظار تأكيد البنك`,
        en: `Bill ${session.billNo} issued, awaiting bank confirmation`,
      }, 'eFAWATEERCOM', { payMethod: method, billNo: session.billNo, gatewayRef: undefined })
    }
    if (method === 'cliq') return advance(ref, 'pending', { ar: 'أُنشئ طلب CliQ وبانتظار التحويل', en: 'CliQ request created, awaiting transfer' }, 'CliQ', { payMethod: method, gatewayRef: undefined })
    return advance(ref, 'initiated', { ar: 'فُتحت جلسة الدفع', en: 'Payment checkout opened' }, tx.channel, { payMethod: method, gatewayRef: undefined })
  })

  /** The card gateway's webhook: approved goes on to the ERP; anything else is an honest failure. */
  const gatewayResult = (ref: string, outcome: 'approved' | 'declined' | 'cancelled') => inCheckout(async () => {
    const tx = current(ref)
    if (tx.status === 'confirmed') return tx
    if (tx.status !== 'initiated' || tx.payMethod !== 'card') throw new ServiceError('PAYMENT_STATE', 'A card checkout is required.')
    const res = await payments.gatewayResult(tx, outcome, { correlationId: tx.correlationId, channel: tx.channel })
    if (outcome !== 'approved') {
      const note = outcome === 'declined'
        ? { ar: `رفضت بوابة الدفع المعاملة (${res.result})`, en: `Gateway declined (${res.result})` }
        : { ar: 'ألغى المستخدم الدفع', en: 'Payer cancelled at the gateway' }
      return advance(ref, 'failed', note, 'HyperPay', { gatewayRef: res.gatewayRef })
    }
    advance(ref, 'pending', { ar: 'وافقت بوابة الدفع وبانتظار الترحيل', en: 'Gateway approved, posting to ERP' }, 'HyperPay', { gatewayRef: res.gatewayRef })
    return settle(ref)
  })

  /** eFAWATEERCOM or CliQ: the bank's notification arrives, then the ERP settles. */
  const bankConfirmed = (ref: string) => inCheckout(async () => {
    const tx = current(ref)
    if (tx.status === 'confirmed') return tx
    if (tx.status !== 'pending' || (tx.payMethod !== 'cliq' && tx.payMethod !== 'efawateercom')) {
      throw new ServiceError('PAYMENT_STATE', 'A pending bank payment is required.')
    }
    if (!tx.bankRef) {
      const { bankRef } = await payments.bankNotice(tx, { correlationId: tx.correlationId, channel: tx.channel })
      advance(ref, 'pending', { ar: 'وصل إشعار البنك', en: 'Bank notification received' }, tx.payMethod === 'cliq' ? 'CliQ' : 'eFAWATEERCOM', { bankRef })
    }
    return settle(ref)
  })

  async function settle(ref: string) {
    let tx = current(ref)
    if (tx.status === 'confirmed') return tx
    if (tx.status !== 'pending' || !(tx.gatewayRef || tx.bankRef)) throw new ServiceError('PAYMENT_STATE', 'Payment confirmation is required before ERP posting.')
    const opts = { correlationId: tx.correlationId, channel: tx.channel }
    if (!tx.erpDoc) {
      const { erpDoc } = await erp.postTransaction(tx, opts)
      tx = advance(ref, 'pending', { ar: `رُحّلت إلى ERP بالقيد ${erpDoc}`, en: `Posted to ERP as ${erpDoc}` }, 'ERP', { erpDoc })
    }
    if (tx.type === 'cci-new' && tx.policyNo) await erp.activatePolicy(tx.policyNo, ref, opts)
    if (tx.type === 'cci-renew' && tx.policyNo) await erp.renewPolicy(tx.policyNo, ref, tx.amount, opts)
    const { receiptNo } = await erp.issueReceipt(tx, opts)
    tx = advance(ref, 'confirmed', { ar: `صدر الإيصال ${receiptNo}`, en: `Receipt ${receiptNo} issued` }, 'ERP', { receiptNo })
    const text = `KHCF: ${tx.amount.toFixed(3)} JOD received. Receipt ${receiptNo}. Ref ${ref}.`
    if (tx.payer.phone) await send('sms', tx.payer.phone, 'receipt', text, ref, opts)
    if (tx.payer.email) await send('email', tx.payer.email, 'receipt', text, ref, opts)
    return tx
  }

  const retrySettlement = (ref: string) => inCheckout(() => settle(ref))

  /** Sends the same receipt again: same number, and an audit entry for the resend. */
  async function resendReceipt(ref: string, channel: 'sms' | 'email' | 'whatsapp', actor: Channel | string = 'web') {
    const tx = current(ref)
    const to = channel === 'email' ? tx.payer.email : tx.payer.phone
    if (tx.status !== 'confirmed' || !tx.receiptNo || !to) throw new ServiceError('PAYMENT_STATE', 'A confirmed receipt and contact are required.')
    await send(channel, to, 'receipt-resend', `KHCF: your receipt ${tx.receiptNo} for ${tx.amount.toFixed(3)} JOD.`, ref, { correlationId: tx.correlationId })
    record(String(actor), 'receipt.resend', tx.receiptNo!, `${channel} → ${to}`)
  }

  const stopRecurring = (ref: string, phone: string) => inCheckout(async () => {
    const tx = current(ref)
    if (tx.frequency !== 'monthly' || tx.status !== 'confirmed' || !phone || accountPhone(tx.payer.phone) !== phone) {
      throw new ServiceError('PAYMENT_STATE', 'An active monthly gift from this account is required.')
    }
    if (tx.recurringStoppedAt) return tx
    const { stoppedAt } = await call('HyperPay', 'recurring.cancel', { ref }, () => ({ stoppedAt: new Date().toISOString() }), {
      correlationId: tx.correlationId,
      idempotencyKey: `recurring-cancel-${ref}`,
    })
    record('web', 'recurring.cancel', ref)
    return advance(ref, 'confirmed', { ar: 'أُوقف التبرع الشهري', en: 'Monthly giving stopped' }, 'HyperPay', { recurringStoppedAt: stoppedAt })
  })

  return { start, pay, gatewayResult, bankConfirmed, retrySettlement, resendReceipt, stopRecurring }
}
