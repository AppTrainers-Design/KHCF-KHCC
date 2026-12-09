import { call, rid, type CallOptions } from './api'
import type { PayMethod, Transaction } from '@/stores/useTransactions'

export const DEMO_BILLER = 'DEMO-0127'
export const DEMO_CLIQ_ALIAS = 'DEMO-KHCF'

/**
 * Payment channels. Card payments open the gateway's own hosted page (HyperPay), so card details
 * never touch the platform; eFAWATEERCOM bills and CliQ requests stay pending until the bank's
 * notification arrives. Each callback updates the original transaction, keeping its attribution.
 */
export const payments = {
  createSession(tx: Transaction, method: PayMethod, opts?: CallOptions) {
    if (method === 'efawateercom') {
      return call('eFAWATEERCOM', 'bill.create', { billerCode: DEMO_BILLER, ref: tx.ref, amount: tx.amount }, () => ({
        billNo: `DEMO-${tx.ref.slice(4)}`,
        billerCode: DEMO_BILLER,
        service: tx.type === 'donation' ? 'KHCF Donation' : 'KHCF CCI',
        dueDate: new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10),
      }), { ...opts, idempotencyKey: `bill-${tx.ref}` })
    }
    if (method === 'cliq') {
      return call('CliQ', 'request.create', { alias: DEMO_CLIQ_ALIAS, ref: tx.ref, amount: tx.amount }, () => ({
        alias: DEMO_CLIQ_ALIAS,
        reference: tx.ref,
        expires: new Date(Date.now() + 864e5).toISOString(),
      }), { ...opts, idempotencyKey: `cliq-${tx.ref}` })
    }
    return call('HyperPay', 'checkout.create', { merchantTransactionId: tx.ref, amount: tx.amount.toFixed(3), currency: 'JOD', paymentType: 'DB' }, () => ({
      checkoutId: rid('chk').toUpperCase(),
      hostedPage: `pay/${tx.ref}`,
    }), { ...opts, idempotencyKey: `chk-${tx.ref}-${tx.history.length}` })
  },

  gatewayResult(tx: Transaction, outcome: 'approved' | 'declined' | 'cancelled', opts?: CallOptions) {
    return call('HyperPay', 'webhook.payment', { merchantTransactionId: tx.ref, result: outcome }, () => ({
      gatewayRef: `HP-${Math.random().toString(16).slice(2, 8).toUpperCase()}`,
      result: { approved: '000.100.110', declined: '800.100.151', cancelled: '100.396.101' }[outcome],
      outcome,
    }), opts)
  },

  bankNotice(tx: Transaction, opts?: CallOptions) {
    const system = tx.payMethod === 'cliq' ? 'CliQ' : 'eFAWATEERCOM'
    return call(system, system === 'CliQ' ? 'transfer.notify' : 'payment.notify', { ref: tx.ref, billNo: tx.billNo, amount: tx.amount }, () => ({
      bankRef: `BNK-${Math.random().toString(16).slice(2, 9).toUpperCase()}`,
      settled: true,
    }), { ...opts, idempotencyKey: `notice-${tx.ref}` })
  },

  inPerson(tx: Transaction, method: 'cash' | 'pos', terminalRef: string, opts?: CallOptions) {
    const system = method === 'cash' ? 'CashDesk' : 'POS'
    return call(system, 'payment.confirm', { ref: tx.ref, amount: tx.amount, operator: tx.operator, session: tx.cashSessionId, terminalRef: terminalRef || undefined }, () => ({
      reference: method === 'cash' ? `CASH-${tx.ref}` : terminalRef,
    }), { ...opts, idempotencyKey: `in-person-${tx.ref}` })
  },
}
