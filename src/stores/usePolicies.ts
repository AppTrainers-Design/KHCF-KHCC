import { persisted, refreshPersisted } from './persist'

/** CCI subscriptions as the ERP holds them; the platform only ever reads and requests changes. */
export interface Member {
  name: string
  relation: 'self' | 'spouse' | 'child' | 'parent'
  age: number
}

export interface Policy {
  policyNo: string
  holder: { name: string; nationalId: string; phone: string; email: string }
  members: Member[]
  status: 'pending' | 'active' | 'expired'
  start?: string
  end?: string
  premium: number
  txRef?: string
  appliedRefs?: string[]
}

const SEED: Policy[] = [
  {
    policyNo: 'P-2025-004812',
    holder: { name: 'سامر خليل (تجريبي)', nationalId: '9851012345', phone: '0790000001', email: 'samer@example.com' },
    members: [
      { name: 'سامر خليل', relation: 'self', age: 41 },
      { name: 'هند خليل', relation: 'spouse', age: 38 },
      { name: 'ليث خليل', relation: 'child', age: 9 },
    ],
    status: 'active',
    start: '2025-12-20',
    end: '2026-12-19',
    premium: 220.4,
  },
]

const policies = persisted<Policy[]>('policies', SEED)

export function usePolicies() {
  const byNo = (no: string) => policies.value.find((p) => p.policyNo === no.trim().toUpperCase())
  function upsert(p: Policy) {
    policies.value = policies.value.some((x) => x.policyNo === p.policyNo)
      ? policies.value.map((x) => (x.policyNo === p.policyNo ? p : x))
      : [p, ...policies.value]
    return p
  }
  return { policies, byNo, upsert, refresh: () => refreshPersisted(policies) }
}
