import { nextTick } from 'vue'
import { createRouter, createWebHashHistory, type RouteLocationNormalized } from 'vue-router'
import { i18n, setLocale, type Locale } from '@/i18n'

export const router = createRouter({
  // Hash history: deep links never 404 on GitHub Pages.
  history: createWebHashHistory(),
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
  routes: [
    { path: '/', redirect: '/ar' },
    { path: '/:locale(ar|en)', name: 'home', component: () => import('@/pages/HomePage.vue'), meta: { title: 'brand.khcf' } },
    { path: '/:locale(ar|en)/khcc', name: 'khcc-home', component: () => import('@/pages/KhccHomePage.vue'), meta: { title: 'brand.khcc' } },
    { path: '/:locale(ar|en)/:rest(.*)*', name: 'soon', component: () => import('@/pages/ComingSoon.vue'), meta: { title: 'soon.title' } },
    { path: '/:pathMatch(.*)*', redirect: '/ar' },
  ],
})

router.beforeEach((to) => {
  setLocale(((to.params.locale as string) || 'ar') as Locale)
})

/*
 * Switching doors between the two homes: the shared courses (header, course line) hold still
 * while each institution's facade re-lays itself into its new place, via the View Transitions API.
 */
const HOMES = new Set(['home', 'khcc-home'])
let finishDoorSwitch: (() => void) | null = null

function isDoorSwitch(to: RouteLocationNormalized, from: RouteLocationNormalized) {
  return (
    HOMES.has(String(to.name)) &&
    HOMES.has(String(from.name)) &&
    to.name !== from.name &&
    to.params.locale === from.params.locale
  )
}

router.beforeResolve((to, from) => {
  if (!isDoorSwitch(to, from)) return
  if (typeof document.startViewTransition !== 'function') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  return new Promise<void>((resolve) => {
    document.startViewTransition(
      () =>
        new Promise<void>((domUpdated) => {
          finishDoorSwitch = domUpdated
          resolve()
        }),
    )
  })
})

router.afterEach((to) => {
  const t = i18n.global.t
  document.title = `${t(String(to.meta.title ?? 'brand.pair'))} · ${t('ribbon.label')}`
  if (finishDoorSwitch) {
    const done = finishDoorSwitch
    finishDoorSwitch = null
    nextTick(done)
  }
})
