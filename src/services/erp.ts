import { call, ServiceError, type CallOptions } from './api'
import { persisted, refreshPersisted } from '@/stores/persist'
import { usePolicies, type Member, type Policy } from '@/stores/usePolicies'
import { accountPhone } from './identity'
import { useTransactions, type Transaction } from '@/stores/useTransactions'

/**
 * KHCF ERP: the system of record. Prices, eligibility, policy numbers, GL postings and official
 * receipt numbers come only from here; the web, the app and the agent screens never calculate them.
 * Price bands below are illustrative figures for the demo.
 */
const PRICE_LIST = 'CCI-2026-STD'
const BANDS: [number, number, number][] = [
  [0, 17, 38],
  [18, 39, 72],
  [40, 49, 118],
  [50, 59, 190],
  [60, 69, 320],
]
const MAX_NEW_AGE = 69
const FAMILY_DISCOUNT = 0.05

export interface QuoteLine extends Member {
  premium: number
}
export interface Quote {
  quoteId: string
  priceList: string
  lines: QuoteLine[]
  subtotal: number
  discount: number
  total: number
  validUntil: string
}

const seq = persisted('erp-seq', { receipt: 123, policy: 6120, gl: 118204, reversal: 0 })
const round3 = (n: number) => Math.round(n * 1000) / 1000
const pad = (n: number, w: number) => String(n).padStart(w, '0')
const ammanDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Amman', year: 'numeric', month: '2-digit', day: '2-digit' })

function price(members: Member[], renewal: boolean): Quote {
  if (!members.length || members.length > 8) throw new ServiceError('MEMBERS_RANGE', 'A subscription covers 1 to 8 members.')
  const lines = members.map((m) => {
    if (!Number.isInteger(m.age) || m.age < 0 || m.age > 120) throw new ServiceError('AGE_NOT_ELIGIBLE', 'Enter a valid member age.')
    const band = BANDS.find(([lo, hi]) => m.age >= lo && m.age <= hi)
    if (!band && !renewal) throw new ServiceError('AGE_NOT_ELIGIBLE', `Age ${m.age} is above the new-enrolment limit (${MAX_NEW_AGE}).`)
    return { ...m, premium: band ? band[2] : 480 }
  })
  const subtotal = round3(lines.reduce((s, l) => s + l.premium, 0))
  const discount = members.length >= 3 ? round3(subtotal * FAMILY_DISCOUNT) : 0
  return {
    quoteId: `Q-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    priceList: PRICE_LIST,
    lines,
    subtotal,
    discount,
    total: round3(subtotal - discount),
    validUntil: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
  }
}

/** Published nisab, held in the ERP's Zakat configuration (illustrative value). */
const NISAB = { value: 4250, asOf: '2026-12-01', basis: '85 g gold' }

export const erp = {
  zakat(assets: { cash: number; gold: number; trade: number; receivable: number; debts: number }, opts?: CallOptions) {
    return call('ERP', 'zakat.calculate', assets, () => {
      const net = round3(assets.cash + assets.gold + assets.trade + assets.receivable - assets.debts)
      const due = net >= NISAB.value
      return { net, nisab: NISAB.value, nisabAsOf: NISAB.asOf, basis: NISAB.basis, due, zakat: due ? round3(net * 0.025) : 0 }
    }, opts)
  },

  quoteCci(members: Member[], opts?: CallOptions) {
    return call('ERP', 'cci.quote', { priceList: PRICE_LIST, members: members.map(({ relation, age }) => ({ relation, age })) }, () => price(members, false), opts)
  },

  enrollCci(quote: Quote, holder: Policy['holder'], opts?: CallOptions) {
    const { refresh, upsert } = usePolicies()
    return call('ERP', 'cci.enrol', { quoteId: quote.quoteId, holder: { nationalId: holder.nationalId.replace(/\d(?=\d{3})/g, '•') } }, () => {
      if (Date.parse(quote.validUntil) <= Date.now()) throw new ServiceError('QUOTE_EXPIRED', 'Request a new quote.')
      refreshPersisted(seq)
      refresh()
      seq.value = { ...seq.value, policy: seq.value.policy + 1 }
      const policy: Policy = {
        policyNo: `P-2026-${pad(seq.value.policy, 6)}`,
        holder,
        members: quote.lines.map(({ name, relation, age }) => ({ name, relation, age })),
        status: 'pending',
        premium: quote.total,
      }
      upsert(policy)
      return { policyNo: policy.policyNo, status: 'pending_payment' }
    }, opts)
  },

  renewalQuote(policyNo: string, phone: string, opts?: CallOptions) {
    const { byNo, refresh } = usePolicies()
    return call('ERP', 'cci.renewal-quote', { policyNo, phone: phone.replace(/\d(?=\d{3})/g, '•') }, () => {
      refresh()
      const p = byNo(policyNo)
      if (!p || p.status === 'pending' || accountPhone(p.holder.phone) !== accountPhone(phone)) throw new ServiceError('POLICY_NOT_FOUND', 'No policy matches this number and phone.')
      return { policy: p, quote: price(p.members, true) }
    }, { ...opts, logResponse: ({ policy, quote }) => ({ policyNo: policy.policyNo, quoteId: quote.quoteId, total: quote.total }) })
  },

  getStatus(reference: string) {
    const { byRef, byReceipt, refresh } = useTransactions()
    const key = reference.trim().toUpperCase()
    refresh()
    const known = byRef(key) ?? byReceipt(key)
    return call('ERP', 'transaction.status', { reference: key }, () => {
      refresh()
      const tx = byRef(key) ?? byReceipt(key)
      if (!tx) return null
      const { ref, type, amount, status, payMethod, policyNo, receiptNo, history } = tx
      return { ref, type, amount, status, payMethod, policyNo, receiptNo, history }
    }, {
      correlationId: known?.correlationId,
      logResponse: (tx) => tx && { ref: tx.ref, status: tx.status, receiptNo: tx.receiptNo },
    })
  },

  getPolicyStatus(policyNo: string) {
    const { byNo, refresh } = usePolicies()
    return call('ERP', 'cci.policy-status', { policyNo }, () => {
      refresh()
      const policy = byNo(policyNo)
      if (!policy) return null
      const { start, end } = policy
      const status = policy.status === 'active' && end && end < ammanDay.format(new Date()) ? 'expired' : policy.status
      return { policyNo: policy.policyNo, status, start, end }
    })
  },

  postTransaction(tx: Transaction, opts?: CallOptions) {
    return call('ERP', 'gl.post', {
      ref: tx.ref, type: tx.type, amount: tx.amount, purpose: tx.purpose, campaign: tx.campaign,
      channel: tx.channel, operator: tx.operator, partner: tx.partner, cashSession: tx.cashSessionId,
    }, () => {
      if (tx.erpDoc) return { erpDoc: tx.erpDoc, duplicate: true }
      refreshPersisted(seq)
      seq.value = { ...seq.value, gl: seq.value.gl + 1 }
      return { erpDoc: `GL-2026-${seq.value.gl}`, duplicate: false }
    }, { ...opts, idempotencyKey: `gl-${tx.ref}` })
  },

  issueReceipt(tx: Transaction, opts?: CallOptions) {
    return call('ERP', 'receipt.issue', { ref: tx.ref, amount: tx.amount }, () => {
      if (tx.receiptNo) return { receiptNo: tx.receiptNo, duplicate: true }
      refreshPersisted(seq)
      seq.value = { ...seq.value, receipt: seq.value.receipt + 1 }
      return { receiptNo: `RCPT-2026-${pad(seq.value.receipt, 6)}`, duplicate: false }
    }, { ...opts, idempotencyKey: `rcpt-${tx.ref}` })
  },

  reverseDonation(tx: Transaction, reason: string, opts?: CallOptions) {
    return call('ERP', 'gl.reverse-donation', { ref: tx.ref, erpDoc: tx.erpDoc, reason }, () => {
      refreshPersisted(seq)
      seq.value = { ...seq.value, reversal: (seq.value.reversal ?? 0) + 1 }
      return { reversalDoc: `RV-${pad(seq.value.reversal, 6)}` }
    }, { ...opts, idempotencyKey: `reverse-${tx.ref}` })
  },

  activatePolicy(policyNo: string, txRef: string, opts?: CallOptions) {
    const { byNo, upsert, refresh } = usePolicies()
    return call('ERP', 'cci.activate', { policyNo, txRef }, () => {
      refresh()
      const p = byNo(policyNo)
      if (!p) throw new ServiceError('POLICY_NOT_FOUND', 'This policy does not exist.')
      if (p.appliedRefs?.includes(txRef) || p.txRef === txRef) return { policyNo, status: p.status, start: p.start, end: p.end }
      const start = ammanDay.format(new Date())
      const stop = new Date(start)
      stop.setUTCFullYear(stop.getUTCFullYear() + 1)
      stop.setUTCDate(stop.getUTCDate() - 1)
      const end = stop.toISOString().slice(0, 10)
      upsert({ ...p, status: 'active', start, end, txRef, appliedRefs: [...(p.appliedRefs ?? []), txRef] })
      return { policyNo, status: 'active', start, end }
    }, { ...opts, idempotencyKey: `activate-${txRef}` })
  },

  renewPolicy(policyNo: string, txRef: string, premium: number, opts?: CallOptions) {
    const { byNo, upsert, refresh } = usePolicies()
    return call('ERP', 'cci.renew', { policyNo, txRef }, () => {
      refresh()
      const p = byNo(policyNo)
      if (!p) throw new ServiceError('POLICY_NOT_FOUND', 'This policy does not exist.')
      if (p.appliedRefs?.includes(txRef) || p.txRef === txRef) return { policyNo, status: p.status, end: p.end }
      const today = ammanDay.format(new Date())
      const previousEnd = p.end && p.end >= today ? p.end : undefined
      const from = new Date(previousEnd ?? today)
      if (previousEnd) from.setUTCDate(from.getUTCDate() + 1)
      const end = new Date(from)
      end.setUTCFullYear(end.getUTCFullYear() + 1)
      end.setUTCDate(end.getUTCDate() - 1)
      upsert({ ...p, status: 'active', start: previousEnd ? p.start : today, end: end.toISOString().slice(0, 10), premium, txRef, appliedRefs: [...(p.appliedRefs ?? []), txRef] })
      return { policyNo, status: 'active', end: end.toISOString().slice(0, 10) }
    }, { ...opts, idempotencyKey: `renew-${txRef}` })
  },
}
