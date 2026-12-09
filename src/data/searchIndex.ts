import type { L10n } from '@/composables/useLocalized'
import { docs, fixedTitles } from './docs'
import { liveCampaigns } from './campaigns'
import { publicDoc } from './publicContent'
import { news } from './news'
import { doctors } from './doctors'
import { trials } from './trials'
import { specialties } from './home'
import { doorOf, type Door } from './site'

/** One searchable entry, in both languages, pointing at the page that answers it. */
export interface SearchEntry {
  path: string
  door: Door
  type: 'page' | 'campaign' | 'news' | 'doctor' | 'service' | 'trial'
  title: L10n
  text: L10n
  /** Extra words the entry should be found by. */
  keys: string
}

const both = (l: L10n) => `${l.ar} ${l.en}`
const door = (path: string) => doorOf(`/ar/${path}`)

export const searchIndex = (): SearchEntry[] => [
  ...([
    ['donate', { ar: 'تبرّع مرة واحدة أو شهرياً.', en: 'Give once or monthly.' }, 'زكاة صدقة دعم المرضى zakat charity gift'],
    ['cci', { ar: 'اطلب عرض سعر أو اشترك في التأمين.', en: 'Get a quote or enrol in cancer care insurance.' }, 'عائلة قسط policy premium'],
    ['cci/renew', { ar: 'اعرض سعر التجديد لرقم اشتراكك.', en: 'Get a renewal quote for your policy.' }, 'cci تجديد insurance renewal'],
    ['account', { ar: 'اعرض إيصالاتك واشتراكاتك.', en: 'View your receipts and policies.' }, 'رقم الهاتف otp login donations'],
    ['track', { ar: 'تابع حالة التبرع أو الاشتراك أو الشكوى.', en: 'Track a donation, subscription or complaint.' }, 'إيصال reference receipt status'],
  ] satisfies [string, L10n, string][]).map(([path, text, keys]): SearchEntry =>
    ({ path, door: 'khcf', type: 'page', title: fixedTitles[path], text, keys })),
  ...Object.keys(docs).flatMap((path): SearchEntry[] => {
    const d = publicDoc(path)
    if (!d) return []
    const keys =
      d.kind === 'doc'
        ? d.sections.flatMap((s) => [both(s.heading), ...(s.body ?? []).map(both), ...(s.points ?? []).map(both), ...(s.steps ?? []).map((x) => both(x.title))]).join(' ')
        : d.blocks.map((b) => both(b.title)).join(' ')
    return [{ path, door: door(path), type: path.startsWith('khcc/services/') ? 'service' : 'page', title: d.title, text: d.lede, keys }]
  }),
  ...liveCampaigns().map((c): SearchEntry => ({ path: `c/${c.slug}`, door: 'khcf', type: 'campaign', title: c.title, text: c.lede, keys: c.story.map(both).join(' ') })),
  ...news.map((n): SearchEntry => ({ path: n.path, door: 'khcf', type: 'news', title: n.title, text: n.lede, keys: n.body.map(both).join(' ') })),
  ...doctors.map((d): SearchEntry => {
    const s = specialties.find((x) => x.id === d.specialty)!
    return { path: `khcc/doctors/${d.id}`, door: 'khcc', type: 'doctor', title: d.name, text: s.name, keys: d.focus.map(both).join(' ') }
  }),
  ...trials.map((x): SearchEntry => ({ path: `khcc/trials?q=${x.id}`, door: 'khcc', type: 'trial', title: x.title, text: x.summary, keys: `${x.id} ${x.eligibility.map(both).join(' ')}` })),
]
