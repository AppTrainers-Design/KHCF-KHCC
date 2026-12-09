import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { doorOf, DOMAINS, type Door } from '@/data/site'
import type { Locale } from '@/i18n'

/** Which institution's door the visitor stands at, and locale-aware paths on the shared platform. */
export function useDoor() {
  const route = useRoute()
  const locale = computed(() => ((route.params.locale as string) || 'ar') as Locale)
  const app = computed(() => route.meta.app === true)
  const channel = computed(() => app.value ? 'app' as const : 'web' as const)
  const door = computed<Door>(() => doorOf(route.path.replace(/^\/(ar|en)\/app(?=\/|$)/, '/$1')))
  const other = computed<Door>(() => (door.value === 'khcf' ? 'khcc' : 'khcf'))
  const domain = computed(() => DOMAINS[door.value])

  /** `to('khcc/doctors')` → `/ar/khcc/doctors`; `to('')` → `/ar`. */
  const website = (path: string) => (path ? `/${locale.value}/${path}` : `/${locale.value}`)
  const to = (path: string) => {
    const journey = /^(?:donate|cci(?:\/(?:renew|complaint))?|pay\/[^/]+|receipt\/[^/]+|account(?:\/cci\/[^/]+)?|track|khcc\/doctors(?:\/[^/]+)?)$/
    if (app.value && (!path || journey.test(path.split('?')[0]))) return website(path ? `app/${path}` : 'app')
    return website(path)
  }

  /** The same page in the other language. */
  const switchLocale = computed(() => {
    const next: Locale = locale.value === 'ar' ? 'en' : 'ar'
    return { path: route.path.replace(/^\/(ar|en)/, `/${next}`), query: route.query }
  })

  return { locale, door, other, domain, app, channel, to, website, switchLocale }
}
