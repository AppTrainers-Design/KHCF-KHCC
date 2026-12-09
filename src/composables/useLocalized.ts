import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Locale } from '@/i18n'

/** A string authored in both languages. */
export interface L10n {
  ar: string
  en: string
}

/** Picks the current language from bilingual data and formats numbers the Jordanian way (Latin digits). */
export function useLocalized() {
  const { locale, t } = useI18n()
  const current = computed(() => locale.value as Locale)
  const isAr = computed(() => current.value === 'ar')

  const tx = (value: L10n) => value[current.value] ?? value.ar

  /** Inline bilingual copy for flow screens: `l('تبرّع', 'Donate')`. */
  const l = (ar: string, en: string) => (isAr.value ? ar : en)

  const numberLocale = computed(() => (isAr.value ? 'ar-JO-u-nu-latn' : 'en-JO'))

  /** 38 -> "38.000" (fils precision, as JOD prices are written). */
  const price = (value: number) =>
    new Intl.NumberFormat(numberLocale.value, { minimumFractionDigits: 3, maximumFractionDigits: 3 }).format(value)

  const num = (value: number, digits = 0) =>
    new Intl.NumberFormat(numberLocale.value, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value)

  const date = (iso: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(numberLocale.value, options).format(new Date(iso + 'T12:00:00'))

  /** "15%" isolated left-to-right, so Arabic text never flips it to "%15". */
  const pct = (value: number) => `⁦${value}%⁩`

  return { t, tx, l, isAr, locale: current, price, num, date, pct }
}
