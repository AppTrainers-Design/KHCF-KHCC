import type { L10n } from '@/composables/useLocalized'
import { docs, fixedTitles } from './docs'
import { campaignBySlug } from './campaigns'
import { newsById } from './news'
import { doctorById } from './doctors'
import { HOME_PATH, type Door } from './site'
import { publicDoc } from './publicContent'

const HOME_TITLE: Record<Door, L10n> = {
  khcf: { ar: 'مؤسسة الحسين للسرطان', en: 'King Hussein Cancer Foundation' },
  khcc: { ar: 'مركز الحسين للسرطان', en: 'King Hussein Cancer Center' },
}

/** The title of any page on the platform, by its path under the locale (query ignored). */
export function titleOf(path: string): L10n | undefined {
  const clean = path.split('?')[0]
  if (clean === HOME_PATH.khcf) return HOME_TITLE.khcf
  if (clean === HOME_PATH.khcc) return HOME_TITLE.khcc
  const doc = publicDoc(clean)
  if (doc) return doc.title
  if (Object.hasOwn(fixedTitles, clean)) return fixedTitles[clean]
  const [head, id] = [clean.slice(0, clean.lastIndexOf('/')), clean.slice(clean.lastIndexOf('/') + 1)]
  if (head === 'c') return campaignBySlug(id)?.title
  if (head === 'news') return newsById(id)?.title
  if (head === 'khcc/doctors') return doctorById(id)?.name
  return undefined
}

/**
 * The trail from the door's home to the page: each ancestor path that is a real page.
 * `khcc/research/groups/precision` → home · Research · Precision oncology.
 */
export function trailOf(path: string, door: Door): { path: string; title: L10n }[] {
  const trail = [{ path: HOME_PATH[door], title: HOME_TITLE[door] }]
  const parts = path.split('/')
  const start = door === 'khcc' ? 2 : 1
  for (let i = start; i < parts.length; i++) {
    const p = parts.slice(0, i).join('/')
    const title = titleOf(p)
    if (title) trail.push({ path: p, title })
  }
  // campaign pages sit under the campaigns index
  if (path.startsWith('c/')) trail.splice(1, 0, { path: 'campaigns', title: docs.campaigns.title })
  return trail
}
