import { persisted, refreshPersisted } from './persist'

/** Who did what to which record: append-only, read by the admin's audit log. */
export interface AuditEvent {
  id: string
  at: string
  actor: string
  action: string
  ref: string
  detail: string
}

const events = persisted<AuditEvent[]>('audit', [])

export function useAudit() {
  function record(actor: string, action: string, ref: string, detail = '') {
    refreshPersisted(events)
    events.value = [{ id: Math.random().toString(36).slice(2, 10), at: new Date().toISOString(), actor, action, ref, detail }, ...events.value].slice(0, 500)
  }
  return { events, record }
}
