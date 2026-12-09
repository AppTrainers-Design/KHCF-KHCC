import { call, ServiceError } from './api'
import { requireAdmin } from './workspaceIdentity'
import { integrations } from '@/data/integrations'
import { persisted, refreshPersisted } from '@/stores/persist'
import { useAudit } from '@/stores/useAudit'
import { titleOf } from '@/data/pages'

export function runSandbox(id: string, fail = false) {
  requireAdmin('integrations')
  const entry = integrations.find((item) => item.id === id)
  if (!entry) throw new ServiceError('EDITOR_STATE', 'Choose an interface.')
  return call(entry.system, 'sandbox.probe', { interface: id, environment: 'simulation', sample: 'demo-001' }, () => {
    if (fail) throw new ServiceError('SANDBOX_TIMEOUT', 'Simulated upstream timeout.')
    return { environment: 'simulation', authority: entry.authority, status: entry.discovery === 'prototype' ? 'sample_accepted' : 'discovery_pending' }
  }, { channel: 'admin' })
}

const redirectRules = persisted<Record<string, string>>('seo-redirects', { 'khcc/old-doctors': 'khcc/doctors' })
const cleanPath = (value: string) => value.trim().toLowerCase().replace(/^\/+|\/+$/g, '')

export const redirectTarget = (path: string) => Object.hasOwn(redirectRules.value, path) ? redirectRules.value[path] : undefined

export function useRedirects() {
  function save(from: string, to: string) {
    const source = cleanPath(from)
    const destination = cleanPath(to)
    const actor = requireAdmin('integrations')
    refreshPersisted(redirectRules)
    if (!/^(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*[a-z0-9]+(?:-[a-z0-9]+)*$/.test(source) || ['admin', 'agent', 'partner', 'app', 'pay', 'receipt', 'account', 'r'].includes(source.split('/')[0])
        || titleOf(source) || source === destination || !titleOf(destination) || redirectTarget(destination)) throw new ServiceError('REDIRECT_INVALID', 'Use a legacy path and an existing public destination.')
    redirectRules.value = { ...redirectRules.value, [source]: destination }
    useAudit().record(actor.id, 'platform.redirect-save', source, destination)
  }

  function remove(source: string) {
    const actor = requireAdmin('integrations')
    refreshPersisted(redirectRules)
    const remaining = { ...redirectRules.value }
    delete remaining[source]
    redirectRules.value = remaining
    useAudit().record(actor.id, 'platform.redirect-remove', source)
  }

  return { redirectRules, save, remove }
}
