import { watchEffect, type MaybeRefOrGetter, toValue } from 'vue'
import { i18n } from '@/i18n'

/** Sets the tab title for pages whose title comes from their data rather than the route. */
export function useTitle(title: MaybeRefOrGetter<string | undefined>) {
  watchEffect(() => {
    const value = toValue(title)
    if (value) document.title = `${value} · ${i18n.global.t('ribbon.label')}`
  })
}
