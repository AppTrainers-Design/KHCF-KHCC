import { nextTick } from 'vue'
import { createRouter, createWebHashHistory, type RouteLocationNormalized } from 'vue-router'
import { i18n, setLocale, type Locale } from '@/i18n'
import { redirectTarget } from '@/services/platformOps'
import { publicDoc } from '@/data/publicContent'

export const router = createRouter({
  // Hash history: deep links never 404 on GitHub Pages.
  history: createWebHashHistory(),
  // filters rewrite the query in place: keep the reader where they are
  scrollBehavior: (to, from, saved) => saved ?? (to.path === from.path ? false : { top: 0 }),
  routes: [
    { path: '/', redirect: '/ar' },
    { path: '/:locale(ar|en)', name: 'home', component: () => import('@/pages/HomePage.vue'), meta: { title: 'brand.khcf' } },
    { path: '/:locale(ar|en)/khcc', name: 'khcc-home', component: () => import('@/pages/KhccHomePage.vue'), meta: { title: 'brand.khcc' } },
    { path: '/:locale(ar|en)/c/:slug', name: 'campaign', component: () => import('@/pages/CampaignPage.vue') },
    { path: '/:locale(ar|en)/news', name: 'news', component: () => import('@/pages/NewsPage.vue') },
    { path: '/:locale(ar|en)/news/:id', name: 'news-item', component: () => import('@/pages/NewsArticle.vue') },
    { path: '/:locale(ar|en)/khcc/doctors', name: 'doctors', component: () => import('@/pages/DoctorsPage.vue') },
    { path: '/:locale(ar|en)/khcc/doctors/:id', name: 'doctor', component: () => import('@/pages/DoctorPage.vue') },
    { path: '/:locale(ar|en)/khcc/trials', name: 'trials', component: () => import('@/pages/TrialsPage.vue') },
    { path: '/:locale(ar|en)/search', name: 'search', component: () => import('@/pages/SearchPage.vue') },
    { path: '/:locale(ar|en)/credits', name: 'credits', component: () => import('@/pages/CreditsPage.vue') },
    { path: '/:locale(ar|en)/donate', name: 'donate', component: () => import('@/pages/DonatePage.vue') },
    { path: '/:locale(ar|en)/cci', name: 'cci', component: () => import('@/pages/CciPage.vue') },
    { path: '/:locale(ar|en)/cci/renew', name: 'cci-renew', component: () => import('@/pages/CciRenewPage.vue') },
    { path: '/:locale(ar|en)/cci/verify/:no', name: 'cci-verify', component: () => import('@/pages/CciCardPage.vue') },
    { path: '/:locale(ar|en)/pay/:ref', name: 'pay', component: () => import('@/pages/PayPage.vue') },
    { path: '/:locale(ar|en)/receipt/:no', name: 'receipt', component: () => import('@/pages/ReceiptPage.vue') },
    { path: '/:locale(ar|en)/account', name: 'account', component: () => import('@/pages/AccountPage.vue') },
    { path: '/:locale(ar|en)/account/cci/:no', name: 'account-cci-card', component: () => import('@/pages/CciCardPage.vue') },
    { path: '/:locale(ar|en)/track', name: 'track', component: () => import('@/pages/TrackPage.vue') },
    { path: '/:locale(ar|en)/agent', name: 'agent', component: () => import('@/pages/AgentPage.vue') },
    { path: '/:locale(ar|en)/partner', name: 'partner', component: () => import('@/pages/PartnerPage.vue') },
    { path: '/:locale(ar|en)/r/:token', name: 'referral', component: () => import('@/pages/ReferralPage.vue') },
    { path: '/:locale(ar|en)/admin/:section?', name: 'admin', component: () => import('@/pages/AdminPage.vue') },
    { path: '/:locale(ar|en)/guide', name: 'guide', component: () => import('@/pages/GuidePage.vue') },
    { path: '/:locale(ar|en)/assistant', name: 'assistant', component: () => import('@/pages/AssistantPage.vue') },
    {
      path: '/:locale(ar|en)/app',
      component: () => import('@/components/layout/AppDemoLayout.vue'),
      meta: { app: true },
      children: [
        { path: '', name: 'app-home', component: () => import('@/pages/AppHomePage.vue') },
        { path: 'donate', name: 'app-donate', component: () => import('@/pages/DonatePage.vue') },
        { path: 'cci', name: 'app-cci', component: () => import('@/pages/CciPage.vue') },
        { path: 'cci/renew', name: 'app-cci-renew', component: () => import('@/pages/CciRenewPage.vue') },
        { path: 'cci/complaint', name: 'app-cci-complaint', component: () => import('@/pages/DocPage.vue') },
        { path: 'pay/:ref', name: 'app-pay', component: () => import('@/pages/PayPage.vue') },
        { path: 'receipt/:no', name: 'app-receipt', component: () => import('@/pages/ReceiptPage.vue') },
        { path: 'account', name: 'app-account', component: () => import('@/pages/AccountPage.vue') },
        { path: 'account/cci/:no', name: 'app-cci-card', component: () => import('@/pages/CciCardPage.vue') },
        { path: 'track', name: 'app-track', component: () => import('@/pages/TrackPage.vue') },
        { path: 'notifications', name: 'app-notifications', component: () => import('@/pages/AppNotificationsPage.vue') },
        { path: 'khcc/doctors', name: 'app-doctors', component: () => import('@/pages/DoctorsPage.vue') },
        { path: 'khcc/doctors/:id', name: 'app-doctor', component: () => import('@/pages/DoctorPage.vue') },
      ],
    },
    // every CMS page of both doors; paths with no page yet show the "being built" plaque
    { path: '/:locale(ar|en)/:rest(.*)*', name: 'page', component: () => import('@/pages/DocPage.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/ar' },
  ],
})

router.beforeEach((to) => {
  const locale = ((to.params.locale as string) || 'ar') as Locale
  setLocale(locale)
  if (to.name === 'page') {
    const path = to.path.replace(/^\/(ar|en)\//, '').replace(/\/$/, '')
    const target = redirectTarget(path)
    if (target !== undefined) return { path: target ? `/${locale}/${target}` : `/${locale}`, query: to.query, hash: to.hash, replace: true }
  }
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
  const locale = ((to.params.locale as string) || 'ar') as Locale
  const path = to.path.replace(/^\/(ar|en)\/?/, '')
  const page = to.name === 'page' ? publicDoc(path) : undefined
  document.querySelector('meta[name="description"]')?.setAttribute('content',
    page?.lede[locale] ?? (locale === 'ar' ? 'النموذج التجريبي الرقمي لمؤسسة ومركز الحسين للسرطان.' : 'The King Hussein Cancer Foundation and Center digital platform prototype.'))
  if (finishDoorSwitch) {
    const done = finishDoorSwitch
    finishDoorSwitch = null
    nextTick(done)
  }
})
