import { call, rid, type CallOptions } from './api'
import { useNotifications, type NotifyChannel } from '@/stores/useNotifications'

/**
 * One messaging interface for SMS, WhatsApp, email and push. Switching the provider (for example to
 * Infobip) changes who carries the message, never the workflow that sends it.
 */
const mask = (to: string) => (to.includes('@') ? to.replace(/^(.).*(@.*)$/, '$1•••$2') : to.replace(/\d(?=\d{3})/g, '•'))

export async function send(channel: NotifyChannel, to: string, template: string, text: string, ref?: string, opts?: CallOptions) {
  const { outbox, provider } = useNotifications()
  return call('Notify', `${channel}.send`, { provider: provider.value, to: mask(to), template, ref }, () => {
    const id = rid('msg')
    outbox.value = [{ id, at: new Date().toISOString(), channel, to, template, text, provider: provider.value, status: 'sent' as const, ref }, ...outbox.value].slice(0, 300)
    return { messageId: id, provider: provider.value, status: 'accepted' }
  }, opts)
}
