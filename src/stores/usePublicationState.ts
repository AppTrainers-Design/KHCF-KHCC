import { persisted } from './persist'
import type { Campaign } from '@/data/campaigns'
import type { L10n } from '@/composables/useLocalized'

export interface PageCopy {
  title: L10n
  lede: L10n
  body: L10n
  owner: L10n
  reviewDate: string
  expiresOn: string
}
export interface PageVersion extends PageCopy {
  id: string
  author: string
  reviewer?: string
  publishedAt?: string
}
export interface PageWorkflow {
  working?: PageVersion & { stage: 'draft' | 'review' | 'approved' | 'scheduled'; publishAt?: number }
  live?: PageVersion
  versions: PageVersion[]
}

export const pagesInCms = persisted<Record<string, PageWorkflow>>('cms-workflow', {})
export const publishedCampaigns = persisted<Campaign[]>('cms-campaigns', [])
