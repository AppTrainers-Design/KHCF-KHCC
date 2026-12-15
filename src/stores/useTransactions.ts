import { persisted, refreshPersisted } from './persist'
import type { Channel } from '@/services/api'
import type { L10n } from '@/composables/useLocalized'

/**
 * One transaction model for every channel: a donation, a new CCI subscription or a renewal.
 * Its history is append-only; the official receipt number exists only once the ERP has posted it.
 */
export type TxType = 'donation' | 'cci-new' | 'cci-renew'
export type TxStatus = 'initiated' | 'pending' | 'confirmed' | 'failed' | 'reversed'
export type PayMethod = 'card' | 'efawateercom' | 'cliq' | 'cash' | 'pos' | 'link'

export interface Payer {
  name: string
  phone: string
  email: string
}

export interface Transaction {
  ref: string
  type: TxType
  amount: number
  currency: 'JOD'
  channel: Channel
  purpose?: string
  campaign?: string
  frequency?: 'once' | 'monthly'
  recurringStoppedAt?: string
  anonymous?: boolean
  payer: Payer
  taxId?: string
  tribute?: { kind: 'honour' | 'memory'; name: string; message: string; notify: string }
  patientCase?: string
  payMethod?: PayMethod
  reviewMethod?: 'card' | 'efawateercom' | 'cliq'
  billNo?: string
  gatewayRef?: string
  bankRef?: string
  inPersonRef?: string
  cashSessionId?: string
  policyNo?: string
  partner?: string
  operator?: string
  status: TxStatus
  receiptNo?: string
  erpDoc?: string
  reversalDoc?: string
  correlationId: string
  createdAt: string
  history: { at: string; status: TxStatus; note: string | L10n; by: string }[]
}

const SEED: Transaction[] = [
  {
    ref: 'DON-261128-4410',
    type: 'donation',
    amount: 50,
    currency: 'JOD',
    channel: 'web',
    purpose: 'zakat',
    campaign: 'zakat',
    frequency: 'once',
    payer: { name: 'سامر خليل (تجريبي)', phone: '0790000001', email: 'samer@example.com' },
    payMethod: 'card',
    gatewayRef: 'HP-8F21C0',
    status: 'confirmed',
    receiptNo: 'RCPT-2026-000123',
    erpDoc: 'GL-2026-118204',
    correlationId: 'corr-seed0001',
    createdAt: '2026-11-28T10:14:00.000Z',
    history: [
      { at: '2026-11-28T10:14:00.000Z', status: 'initiated', note: { ar: 'بدأت المعاملة', en: 'Checkout started' }, by: 'web' },
      { at: '2026-11-28T10:15:12.000Z', status: 'pending', note: { ar: 'وافقت بوابة الدفع', en: 'Gateway callback approved' }, by: 'HyperPay' },
      { at: '2026-11-28T10:15:13.000Z', status: 'confirmed', note: { ar: 'رُحّلت المعاملة وصدر الإيصال RCPT-2026-000123', en: 'Posted to ERP, receipt RCPT-2026-000123' }, by: 'ERP' },
    ],
  },
  {
    ref: 'DON-261207-7302',
    type: 'donation',
    amount: 100,
    currency: 'JOD',
    channel: 'web',
    purpose: 'children',
    campaign: 'children',
    frequency: 'once',
    payer: { name: 'سامر خليل (تجريبي)', phone: '0790000001', email: 'samer@example.com' },
    payMethod: 'efawateercom',
    billNo: '2026120773021',
    status: 'pending',
    correlationId: 'corr-seed0002',
    createdAt: '2026-12-07T18:40:00.000Z',
    history: [
      { at: '2026-12-07T18:40:00.000Z', status: 'initiated', note: { ar: 'بدأت المعاملة', en: 'Checkout started' }, by: 'web' },
      { at: '2026-12-07T18:40:30.000Z', status: 'pending', note: { ar: 'صدرت الفاتورة وبانتظار تأكيد البنك', en: 'Bill issued, awaiting bank confirmation' }, by: 'eFAWATEERCOM' },
    ],
  },
]

const transactions = persisted<Transaction[]>('transactions', SEED)

export function useTransactions() {
  const byRef = (ref: string) => transactions.value.find((t) => t.ref === ref)
  const byReceipt = (no: string) => transactions.value.find((t) => t.status === 'confirmed' && t.receiptNo === no)

  function add(tx: Transaction) {
    refreshPersisted(transactions)
    transactions.value = [tx, ...transactions.value]
    return tx
  }

  /** Moves a transaction on; the history only ever grows. */
  function advance(ref: string, status: TxStatus, note: string | L10n, by: string, patch: Partial<Transaction> = {}) {
    refreshPersisted(transactions)
    transactions.value = transactions.value.map((t) =>
      t.ref === ref ? { ...t, ...patch, status, history: [...t.history, { at: new Date().toISOString(), status, note, by }] } : t,
    )
    return byRef(ref)!
  }

  return { transactions, byRef, byReceipt, add, advance, refresh: () => refreshPersisted(transactions) }
}
