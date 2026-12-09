import { persisted } from './persist'

/** Cookie and analytics consent, and newsletter sign-ups (demo: kept in this browser). */
interface Consent {
  decided: boolean
  analytics: boolean
}
const consent = persisted<Consent>('consent', { decided: false, analytics: false })
const subscribers = persisted<string[]>('newsletter', [])

export function useConsent() {
  function choose(analytics: boolean) {
    consent.value = { decided: true, analytics }
  }
  function reopen() {
    consent.value = { ...consent.value, decided: false }
  }
  function subscribe(email: string) {
    if (!subscribers.value.includes(email)) subscribers.value.push(email)
  }
  return { consent, choose, reopen, subscribe, subscribers }
}
