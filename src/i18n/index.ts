import { createI18n } from 'vue-i18n'
import ar from './ar.json'
import en from './en.json'

export type Locale = 'ar' | 'en'
export const LOCALES: Locale[] = ['ar', 'en']

export const i18n = createI18n({
  legacy: false,
  locale: 'ar',
  fallbackLocale: 'ar',
  messages: { ar, en },
  pluralRules: {
    /*
     * Arabic counts take five forms: none | one | two | 3–10 (plural) | 11 and up (singular
     * accusative), e.g. «لا نتائج | نتيجة واحدة | نتيجتان | 5 نتائج | 12 نتيجة».
     */
    ar: (n: number, choices: number) => {
      if (choices < 5) return Math.min(n, choices - 1)
      if (n === 0) return 0
      if (n === 1) return 1
      if (n === 2) return 2
      const r = n % 100
      return r >= 3 && r <= 10 ? 3 : 4
    },
  },
})

export function setLocale(locale: Locale) {
  i18n.global.locale.value = locale
  const html = document.documentElement
  html.lang = locale
  html.dir = locale === 'ar' ? 'rtl' : 'ltr'
}
