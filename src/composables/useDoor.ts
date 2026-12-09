import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { doorOf, DOMAINS, type Door } from '@/data/site'
import type { Locale } from '@/i18n'

/** Which institution's door the visitor stands at, and locale-aware paths on the shared platform. */
export function useDoor() {
  const route = useRoute()
  const locale = computed(() => ((route.params.locale as string) || 'ar') as Locale)
  const door = computed<Door>(() => doorOf(route.path))
  const other = computed<Door>(() => (door.value === 'khcf' ? 'khcc' : 'khcf'))
  const domain = computed(() => DOMAINS[door.value])

  /** `to('khcc/doctors')` → `/ar/khcc/doctors`; `to('')` → `/ar`. */
  const to = (path: string) => (path ? `/${locale.value}/${path}` : `/${locale.value}`)

  /** The same page in the other language. */
  const switchLocale = computed(() => {
    const next: Locale = locale.value === 'ar' ? 'en' : 'ar'
    return { path: route.path.replace(/^\/(ar|en)/, `/${next}`), query: route.query }
  })

  return { locale, door, other, domain, to, switchLocale }
}
