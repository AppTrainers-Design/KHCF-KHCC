import { persisted } from './persist'

/** The outbox of every message the platform sends, whichever provider carries it. */
export type NotifyChannel = 'sms' | 'whatsapp' | 'email' | 'push'
export type Provider = 'local-gateway' | 'infobip'

export interface Message {
  id: string
  at: string
  channel: NotifyChannel
  to: string
  template: string
  text: string
  provider: Provider
  status: 'sent' | 'failed'
  ref?: string
}

const outbox = persisted<Message[]>('outbox', [])
const provider = persisted<Provider>('notify-provider', 'local-gateway')
const pushAccounts = persisted<string[]>('push-accounts', [])

export function useNotifications() {
  return { outbox, provider, pushAccounts }
}
