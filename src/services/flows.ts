import { erp } from './erp'
import { payments } from './payments'
import { send, sendSubscribedPush } from './notify'
import { call, rid, ServiceError, type Channel } from './api'
import { accountPhone } from './identity'
import { makeRef } from '@/stores/refs'
import { useTransactions, type PayMethod, type Transaction } from '@/stores/useTransactions'
import { useAudit } from '@/stores/useAudit'
import { currentPartner } from './referral'
import { requireAdmin, requireWorkspace } from './workspaceIdentity'

/**
 * The transaction flows every channel shares: start a checkout, take the payment outcome, settle
 * with the ERP. Only a settled transaction has a receipt number; a pending one never claims to.
 */
type NewTx = Omit<Transaction, 'ref' | 'status' | 'history' | 'correlationId' | 'createdAt' | 'currency'>

const PREFIX = { donation: 'DON', 'cci-new': 'CCN', 'cci-renew': 'CCR' } as const
let checkoutQueue = Promise.resolve()

export function withCheckout<T>(run: () => Promise<T>): Promise<T> {
  if (navigator.locks) return navigator.locks.request('khcf-demo:checkout', run).then((value) => value)
  const next = checkoutQueue.then(run)
  checkoutQueue = next.then(() => {}, () => {})
  return next
}

export function useFlows() {
  const { add, advance, byRef, refresh, transactions } = useTransactions()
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
      partner: input.partner ?? currentPartner(),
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

  function saveDonationDraft(input: NewTx & { type: 'donation'; channel: 'web' }, ref?: string) {
    return withCheckout(async () => {
      if (!ref) return start(input)
      const tx = current(ref)
      if (tx.channel !== 'web' || tx.type !== 'donation' || tx.status !== 'initiated' || tx.payMethod) {
        throw new ServiceError('PAYMENT_STATE', 'This donation can no longer be edited.')
      }
      return advance(ref, 'initiated', { ar: 'عُدّلت بيانات التبرّع', en: 'Donation details updated' }, 'web', input)
    })
  }

  /** Opens the chosen payment channel for a transaction. */
  const pay = (ref: string, method: PayMethod) => withCheckout(async () => {
    const tx = current(ref)
    if (method === 'cash' || method === 'pos' || tx.payMethod === 'cash' || tx.payMethod === 'pos') {
      throw new ServiceError('PAYMENT_STATE', 'Use the assisted payment flow.')
    }
    if (method === 'link' && (tx.channel !== 'agent' || tx.operator !== requireWorkspace('agent').id)) {
      throw new ServiceError('WORKSPACE_AUTH', 'This payment link belongs to another operator.')
    }
    if (tx.payMethod === 'link' && method !== 'link' && method !== 'card') throw new ServiceError('PAYMENT_STATE', 'This link requires the card gateway.')
    if (tx.status === 'initiated' && tx.payMethod && tx.payMethod !== 'link') return tx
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
    if (method === 'link' || (method === 'card' && tx.payMethod === 'link')) {
      return advance(ref, 'pending', { ar: 'رابط الدفع جاهز وبانتظار العميل', en: 'Payment link is ready, awaiting the customer' }, 'HyperPay', { payMethod: 'link', gatewayRef: undefined })
    }
    return advance(ref, 'initiated', { ar: 'فُتحت جلسة الدفع', en: 'Payment checkout opened' }, tx.channel, { payMethod: method, gatewayRef: undefined })
  })

  /** The card gateway's webhook: approved goes on to the ERP; anything else is an honest failure. */
  const gatewayResult = (ref: string, outcome: 'approved' | 'declined' | 'cancelled') => withCheckout(async () => {
    const tx = current(ref)
    if (tx.status === 'confirmed') return tx
    const cardReady = tx.status === 'initiated' && tx.payMethod === 'card'
    const linkReady = tx.status === 'pending' && tx.payMethod === 'link' && !tx.gatewayRef
    if (!cardReady && !linkReady) throw new ServiceError('PAYMENT_STATE', 'A card checkout is required.')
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
  async function settleBank(ref: string, reviewer?: string) {
    const tx = current(ref)
    if (tx.status === 'confirmed') return tx
    if (tx.status !== 'pending' || (tx.payMethod !== 'cliq' && tx.payMethod !== 'efawateercom')) {
      throw new ServiceError('PAYMENT_STATE', 'A pending bank payment is required.')
    }
    if (!tx.bankRef) {
      const { bankRef } = await payments.bankNotice(tx, { correlationId: tx.correlationId, channel: reviewer ? 'admin' : tx.channel })
      advance(ref, 'pending', { ar: 'وصل إشعار البنك', en: 'Bank notification received' }, tx.payMethod === 'cliq' ? 'CliQ' : 'eFAWATEERCOM', { bankRef })
    }
    return settle(ref, reviewer)
  }

  const bankConfirmed = (ref: string) => withCheckout(() => settleBank(ref))
  const reconcilePayment = (ref: string) => withCheckout(async () => {
    const actor = requireAdmin('finance')
    const tx = current(ref)
    if (tx.status === 'confirmed') return tx
    const bank = tx.payMethod === 'efawateercom' || tx.payMethod === 'cliq'
    return bank ? settleBank(ref, actor.id) : settle(ref, actor.id)
  })

  const reverseDonation = (ref: string, reason: string) => withCheckout(async () => {
    const actor = requireAdmin('finance')
    const tx = current(ref)
    if (tx.status === 'reversed') return tx
    if (tx.type !== 'donation' || tx.status !== 'confirmed' || tx.payMethod === 'cash' || !tx.erpDoc || !reason.trim()) {
      throw new ServiceError('PAYMENT_STATE', 'Choose a confirmed non-cash donation and enter a reason.')
    }
    const { reversalDoc } = await erp.reverseDonation(tx, reason.trim(), { channel: 'admin', correlationId: tx.correlationId })
    const updated = advance(ref, 'reversed', { ar: `عكس ERP التبرع بالقيد ${reversalDoc}`, en: `ERP reversed the donation as ${reversalDoc}` }, actor.id, { reversalDoc })
    record(actor.id, 'payment.reversed', ref, reason.trim())
    return updated
  })

  const confirmAssisted = (ref: string, method: 'cash' | 'pos', terminalReference = '') => withCheckout(async () => {
    const actor = requireWorkspace('agent')
    const tx = current(ref)
    if (tx.channel !== 'agent' || tx.operator !== actor.id || tx.payMethod !== method) throw new ServiceError('WORKSPACE_AUTH', 'This payment belongs to another operator.')
    if (tx.status === 'confirmed') return tx
    if (tx.status === 'pending' && tx.inPersonRef) return settle(ref)
    if (tx.status !== 'initiated') throw new ServiceError('PAYMENT_STATE', 'This payment cannot be modified.')
    if (method === 'cash' && !tx.cashSessionId) throw new ServiceError('CASH_SESSION', 'Open a cash session to accept cash.')
    const proof = terminalReference.trim().toUpperCase()
    if (method === 'pos' && (!/^[A-Z0-9-]{4,36}$/.test(proof)
      || transactions.value.some((other) => other.payMethod === 'pos' && other.inPersonRef === proof && other.ref !== ref))) {
      throw new ServiceError('POS_REF', 'Invalid or previously recorded POS reference.')
    }
    const { reference } = await payments.inPerson(tx, method, proof, { channel: tx.channel, correlationId: tx.correlationId })
    advance(ref, 'pending', { ar: 'ثبّت الوكيل استلام الدفع', en: 'Agent recorded the payment' }, actor.id, { inPersonRef: reference })
    return settle(ref)
  })

  async function sendPaymentLink(ref: string, locale: 'ar' | 'en', method: 'sms' | 'whatsapp') {
    const actor = requireWorkspace('agent')
    const tx = current(ref)
    if (tx.channel !== 'agent' || tx.operator !== actor.id || tx.payMethod !== 'link' || tx.status !== 'pending' || tx.gatewayRef || !tx.payer.phone) {
      throw new ServiceError('PAYMENT_STATE', 'An unpaid link for this operator is required.')
    }
    const url = `${location.origin}${location.pathname}#/${locale}/pay/${tx.ref}`
    await send(method, tx.payer.phone, 'payment-link', `KHCF demo: ${url}`, tx.ref, { channel: 'agent', correlationId: tx.correlationId })
    record(actor.id, 'payment.link-sent', tx.ref, method)
  }

  async function settle(ref: string, reviewer?: string) {
    let tx = current(ref)
    if (tx.status === 'confirmed') return tx
    if (tx.status !== 'pending' || !(tx.gatewayRef || tx.bankRef || tx.inPersonRef)) throw new ServiceError('PAYMENT_STATE', 'Payment confirmation is required before ERP posting.')
    const opts = { correlationId: tx.correlationId, channel: tx.channel }
    if (!tx.erpDoc) {
      const { erpDoc } = await erp.postTransaction(tx, opts)
      tx = advance(ref, 'pending', { ar: `رُحّلت إلى ERP بالقيد ${erpDoc}`, en: `Posted to ERP as ${erpDoc}` }, 'ERP', { erpDoc })
    }
    if (tx.type === 'cci-new' && tx.policyNo) await erp.activatePolicy(tx.policyNo, ref, opts)
    if (tx.type === 'cci-renew' && tx.policyNo) await erp.renewPolicy(tx.policyNo, ref, tx.amount, opts)
    const { receiptNo } = await erp.issueReceipt(tx, opts)
    tx = advance(ref, 'confirmed', { ar: `صدر الإيصال ${receiptNo}`, en: `Receipt ${receiptNo} issued` }, 'ERP', { receiptNo })
    if (reviewer) record(reviewer, 'payment.reconciled', ref)
    const text = `KHCF: ${tx.amount.toFixed(3)} JOD received. Receipt ${receiptNo}. Ref ${ref}.`
    if (tx.payer.phone) await send('sms', tx.payer.phone, 'receipt', text, ref, opts)
    if (tx.payer.email) await send('email', tx.payer.email, 'receipt', text, ref, opts)
    await sendSubscribedPush(accountPhone(tx.payer.phone), 'receipt', text, ref, opts)
    return tx
  }

  const retrySettlement = (ref: string) => withCheckout(() => settle(ref))

  /** Sends the same receipt again: same number, and an audit entry for the resend. */
  async function resendReceipt(ref: string, channel: 'sms' | 'email' | 'whatsapp', actor: Channel | string = 'web') {
    const tx = current(ref)
    const to = channel === 'email' ? tx.payer.email : tx.payer.phone
    if (tx.status !== 'confirmed' || !tx.receiptNo || !to) throw new ServiceError('PAYMENT_STATE', 'A confirmed receipt and contact are required.')
    await send(channel, to, 'receipt-resend', `KHCF: your receipt ${tx.receiptNo} for ${tx.amount.toFixed(3)} JOD.`, ref, { correlationId: tx.correlationId })
    record(String(actor), 'receipt.resend', tx.receiptNo!, `${channel} → ${to}`)
  }

  const stopRecurring = (ref: string, phone: string) => withCheckout(async () => {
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

  return { start, saveDonationDraft, pay, gatewayResult, bankConfirmed, reconcilePayment, reverseDonation, confirmAssisted, sendPaymentLink, retrySettlement, resendReceipt, stopRecurring }
}
