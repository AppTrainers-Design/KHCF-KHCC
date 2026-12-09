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
})

export function setLocale(locale: Locale) {
  i18n.global.locale.value = locale
  const html = document.documentElement
  html.lang = locale
  html.dir = locale === 'ar' ? 'rtl' : 'ltr'
}
