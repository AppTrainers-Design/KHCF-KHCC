import { call, ServiceError } from './api'
import { persisted, refreshPersisted } from '@/stores/persist'

export const partners = {
  'amman-community': { ar: 'شريك عمّان المجتمعي', en: 'Amman Community Partner', token: 'ku7nP1rM8tTx4qWz' },
  'north-community': { ar: 'شريك الشمال المجتمعي', en: 'Northern Community Partner', token: 'vR3pL0yzE5k2Gs8B' },
}
export type PartnerId = keyof typeof partners

const attribution = persisted<{ partner: PartnerId; expires: number } | null>('referral-attribution', null)
const visits = persisted<Partial<Record<PartnerId, number>>>('referral-visits', {})

export function currentPartner() {
  refreshPersisted(attribution)
  const entry = attribution.value
  return entry && entry.expires > Date.now() ? entry.partner : undefined
}

export function useReferral() {
  async function resolve(token: string) {
    return call('Referral', 'token.resolve', { token }, () => {
      const partner = (Object.keys(partners) as PartnerId[]).find((id) => partners[id].token === token)
      if (!partner) throw new ServiceError('REFERRAL_INVALID', 'Referral link not found.')
      refreshPersisted(visits, attribution)
      visits.value = { ...visits.value, [partner]: (visits.value[partner] ?? 0) + 1 }
      attribution.value = { partner, expires: Date.now() + 7 * 864e5 }
      return partner
    }, { channel: 'partner' })
  }

  return { resolve, visits }
}
