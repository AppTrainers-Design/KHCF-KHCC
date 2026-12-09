import type { L10n } from '@/composables/useLocalized'

/**
 * Patient cases approved for named giving by the Foundation's case committee. Codes only:
 * no names, photos or identifying details are ever published. Figures are illustrative.
 */
export interface PatientCase {
  code: string
  summary: L10n
  remaining: number
}

export const cases: PatientCase[] = [
  { code: 'CASE-2611', summary: { ar: 'علاج كيميائي لطفل', en: 'Chemotherapy for a child' }, remaining: 3200 },
  { code: 'CASE-2638', summary: { ar: 'زراعة خلايا جذعية لشاب', en: 'Stem-cell transplant for a young adult' }, remaining: 18500 },
  { code: 'CASE-2702', summary: { ar: 'علاج إشعاعي لسيدة', en: 'Radiotherapy for a woman' }, remaining: 1450 },
]
