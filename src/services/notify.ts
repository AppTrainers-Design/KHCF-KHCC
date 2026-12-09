import { call, rid, type CallOptions } from './api'
import { refreshPersisted } from '@/stores/persist'
import { useNotifications, type NotifyChannel, type Provider } from '@/stores/useNotifications'
import { useAudit } from '@/stores/useAudit'

/**
 * One messaging interface for SMS, WhatsApp, email and push. Switching the provider (for example to
 * Infobip) changes who carries the message, never the workflow that sends it.
 */
const mask = (to: string) => (to.includes('@') ? to.replace(/^(.).*(@.*)$/, '$1•••$2') : `•••${to.slice(-3)}`)

export async function send(channel: NotifyChannel, to: string, template: string, text: string, ref?: string, opts?: CallOptions) {
  const { outbox, provider } = useNotifications()
  refreshPersisted(provider)
  const selected = provider.value
  return call('Notify', `${channel}.send`, { provider: selected, to: mask(to), template, ref }, () => {
    refreshPersisted(outbox)
    const id = rid('msg')
    outbox.value = [{ id, at: new Date().toISOString(), channel, to, template, text, provider: selected, status: 'sent' as const, ref }, ...outbox.value].slice(0, 300)
    return { messageId: id, provider: selected, status: 'accepted' }
  }, opts)
}

export function setDemoProvider(value: Provider, actor = 'evaluator') {
  const { provider } = useNotifications()
  return call('Notify', 'provider.switch', { provider: value }, () => {
    provider.value = value
    useAudit().record(actor, 'notifications.provider', value)
    return { provider: value }
  }, { channel: 'admin' })
}

export function setPushSubscription(phone: string, active: boolean) {
  const { pushAccounts } = useNotifications()
  return call('Notify', active ? 'push.subscribe' : 'push.unsubscribe', { to: mask(phone) }, () => {
    refreshPersisted(pushAccounts)
    const others = pushAccounts.value.filter((number) => number !== phone)
    pushAccounts.value = active ? [...others, phone] : others
    return { subscribed: active }
  }, { channel: 'app' })
}

export function sendSubscribedPush(phone: string, template: string, text: string, ref?: string, opts?: CallOptions) {
  const { pushAccounts } = useNotifications()
  refreshPersisted(pushAccounts)
  if (phone && pushAccounts.value.includes(phone)) return send('push', phone, template, text, ref, opts)
}
