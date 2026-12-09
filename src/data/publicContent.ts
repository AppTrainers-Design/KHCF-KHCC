import { docs, type PageDoc } from './docs'
import { campaignBlocks } from './campaigns'
import { pagesInCms, type PageCopy } from '@/stores/usePublicationState'

const ammanDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Amman', year: 'numeric', month: '2-digit', day: '2-digit' })
export const todayInAmman = () => ammanDate.format(new Date())

export function initialCopy(path: string): PageCopy {
  const doc = docs[path]
  const review = doc.kind === 'doc' ? doc.review : undefined
  return {
    title: { ...doc.title },
    lede: { ...doc.lede },
    body: doc.kind === 'doc' ? { ...doc.sections[0]?.body?.[0] ?? { ar: '', en: '' } } : { ar: '', en: '' },
    owner: review?.owner ? { ...review.owner } : { ar: 'فريق المحتوى', en: 'Content team' },
    reviewDate: review?.date ? (review.date.length === 7 ? `${review.date}-01` : review.date) : '',
    expiresOn: '',
  }
}

export function publicDoc(path: string): PageDoc | undefined {
  if (!Object.hasOwn(docs, path)) return
  const seed = docs[path]
  const live = pagesInCms.value[path]?.live
  if (live?.expiresOn && live.expiresOn < todayInAmman()) return
  if (seed.kind === 'index') {
    return {
      ...seed,
      title: live?.title ?? seed.title,
      lede: live?.lede ?? seed.lede,
      blocks: path === 'campaigns' ? campaignBlocks() : seed.blocks,
    }
  }
  if (!live) return seed
  const [first, ...rest] = seed.sections
  const lead = live.body.ar && live.body.en
    ? { ...first, heading: first?.heading ?? live.title, body: [live.body, ...(first?.body?.slice(1) ?? [])] }
    : first
  return {
    ...seed,
    title: live.title,
    lede: live.lede,
    sections: lead ? [lead, ...rest] : [],
    review: live.reviewDate ? { date: live.reviewDate, owner: live.owner } : seed.review,
  }
}
