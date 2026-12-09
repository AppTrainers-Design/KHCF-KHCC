import { createRouter, createWebHashHistory } from 'vue-router'
import { i18n, setLocale, type Locale } from '@/i18n'

export const router = createRouter({
  // Hash history: deep links never 404 on GitHub Pages.
  history: createWebHashHistory(),
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
  routes: [
    { path: '/', redirect: '/ar' },
    { path: '/:locale(ar|en)', name: 'home', component: () => import('@/pages/ComingSoon.vue') },
    { path: '/:locale(ar|en)/:rest(.*)*', name: 'soon', component: () => import('@/pages/ComingSoon.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/ar' },
  ],
})

router.beforeEach((to) => {
  setLocale(((to.params.locale as string) || 'ar') as Locale)
})

router.afterEach(() => {
  const t = i18n.global.t
  document.title = `${t('ribbon.label')} · ${t('brand.pair')}`
})
