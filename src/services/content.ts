import { call, rid, ServiceError } from './api'
import { withCheckout } from './flows'
import { requireAdmin } from './workspaceIdentity'
import { refreshPersisted } from '@/stores/persist'
import { useAudit } from '@/stores/useAudit'
import { pagesInCms, publishedCampaigns, type PageCopy, type PageVersion, type PageWorkflow } from '@/stores/usePublicationState'
import { docs } from '@/data/docs'
import { initialCopy, todayInAmman } from '@/data/publicContent'
import { campaignBySlug, type Campaign } from '@/data/campaigns'

const filled = (value: { ar: string; en: string }) => !!value.ar.trim() && !!value.en.trim()
const badState = () => new ServiceError('EDITOR_STATE', 'The edited version or workflow state is invalid.')
const stateOf = (path: string): PageWorkflow => pagesInCms.value[path] ?? { versions: [] }

function update(path: string, state: PageWorkflow) {
  pagesInCms.value = { ...pagesInCms.value, [path]: state }
}

function publish(path: string, version: PageVersion, actor: string, action = 'content.publish', working?: PageWorkflow['working']) {
  const prior = stateOf(path)
  const before = prior.live ?? (prior.versions.length ? undefined : { ...initialCopy(path), id: 'baseline', author: 'seed' })
  const versions = before ? [before, ...prior.versions] : prior.versions
  const { title, lede, body, owner, reviewDate, expiresOn, author, reviewer } = version
  const live = { title, lede, body, owner, reviewDate, expiresOn, author, reviewer, id: rid('version'), publishedAt: new Date().toISOString() }
  update(path, { live, versions, working })
  useAudit().record(actor, action, path, live.id)
  return live.id
}

export function savePage(path: string, copy: PageCopy) {
  return withCheckout(() => call('CMS', 'page.save-draft', { path }, () => {
    const actor = requireAdmin('edit')
    refreshPersisted(pagesInCms)
    if (!Object.hasOwn(docs, path) || !filled(copy.title) || !filled(copy.lede) || !filled(copy.owner) || (!!copy.body.ar.trim() !== !!copy.body.en.trim())
      || (copy.expiresOn && copy.expiresOn < todayInAmman()) || (copy.reviewDate && copy.expiresOn && copy.reviewDate > copy.expiresOn)) throw badState()
    const existing = stateOf(path)
    if (existing.working && existing.working.stage !== 'draft') throw badState()
    const fields = JSON.parse(JSON.stringify(copy)) as PageCopy
    const working = { ...fields, id: rid('draft'), author: actor.id, stage: 'draft' as const }
    update(path, { ...existing, working })
    useAudit().record(actor.id, 'content.draft', path, working.id)
    return working.id
  }, { channel: 'admin' }))
}

export function transitionPage(path: string, id: string, action: 'submit' | 'approve' | 'return' | 'publish' | 'schedule', time?: number) {
  return withCheckout(() => call('CMS', `page.${action}`, { path, id, time }, () => {
    const actor = requireAdmin(action === 'submit' ? 'edit' : 'publish')
    refreshPersisted(pagesInCms)
    const state = stateOf(path)
    const draft = state.working
    const prior = { submit: 'draft', approve: 'review', return: 'review', publish: 'approved', schedule: 'approved' }
    if (!draft || draft.id !== id || draft.stage !== prior[action]) throw badState()
    if (action === 'publish') return publish(path, draft, actor.id)
    if (action === 'schedule' && (!time || time <= Date.now() || (draft.expiresOn && draft.expiresOn < new Date(time).toLocaleDateString('en-CA', { timeZone: 'Asia/Amman' })))) throw badState()
    const next = { submit: 'review', approve: 'approved', return: 'draft', schedule: 'scheduled' } as const
    update(path, {
      ...state, working: {
        ...draft, stage: next[action], reviewer: action === 'approve' ? actor.id : draft.reviewer,
        publishAt: action === 'schedule' ? time : undefined,
      },
    })
    useAudit().record(actor.id, `content.${action}`, path, draft.id)
    return draft.id
  }, { channel: 'admin' }))
}

export function restorePage(path: string, id: string) {
  return withCheckout(() => call('CMS', 'page.restore', { path, id }, () => {
    const actor = requireAdmin('publish')
    refreshPersisted(pagesInCms)
    const state = stateOf(path)
    const previous = state.versions.find((entry) => entry.id === id)
    if (!previous) throw badState()
    return publish(path, previous, actor.id, 'content.restore', state.working)
  }, { channel: 'admin' }))
}

export function promoteScheduledPages() {
  const due = (entry: PageWorkflow['working']) => entry?.stage === 'scheduled' && !!entry.publishAt && entry.publishAt <= Date.now()
  if (!Object.values(pagesInCms.value).some((state) => due(state.working))) return
  void withCheckout(async () => {
    refreshPersisted(pagesInCms)
    for (const [path, state] of Object.entries(pagesInCms.value)) {
      if (state.working && due(state.working)) publish(path, state.working, 'scheduler')
    }
  })
}

export function publishCampaign(campaign: Campaign) {
  return withCheckout(() => call('CMS', 'campaign.publish', { slug: campaign.slug, goal: campaign.goal, purpose: campaign.purpose }, () => {
    const actor = requireAdmin('publish')
    refreshPersisted(publishedCampaigns)
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(campaign.slug) || campaignBySlug(campaign.slug)
       || !filled(campaign.title) || !filled(campaign.lede) || !Number.isFinite(campaign.goal) || campaign.goal < 1) throw badState()
    const entry = JSON.parse(JSON.stringify(campaign)) as Campaign
    publishedCampaigns.value = [...publishedCampaigns.value, entry]
    useAudit().record(actor.id, 'campaign.publish', campaign.slug)
    return { slug: entry.slug }
  }, { channel: 'admin' }))
}
