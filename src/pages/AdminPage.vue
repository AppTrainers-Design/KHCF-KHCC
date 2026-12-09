<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  Activity, ArrowLeftRight, Bot, Cable, ChartNoAxesColumn, ChevronDown, ClipboardCheck,
  Globe, Handshake, House, LayoutDashboard, LogOut, Megaphone, PanelsTopLeft, ReceiptText,
  ShieldCheck, SquareTerminal, UsersRound, WalletCards,
} from 'lucide-vue-next'
import WorkspaceGate from '@/components/flow/WorkspaceGate.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { adminSections, type AdminCapability, type AdminRole } from '@/data/adminAccess'
import { hasPermission } from '@/services/workspaceIdentity'
import { useUi } from '@/stores/useUi'

const components = {
  dashboard: defineAsyncComponent(() => import('@/admin/AdminDashboard.vue')),
  transactions: defineAsyncComponent(() => import('@/admin/AdminTransactions.vue')),
  reconciliation: defineAsyncComponent(() => import('@/admin/AdminReconciliation.vue')),
  channels: defineAsyncComponent(() => import('@/admin/AdminChannels.vue')),
  content: defineAsyncComponent(() => import('@/admin/AdminContent.vue')),
  campaigns: defineAsyncComponent(() => import('@/admin/AdminCampaigns.vue')),
  integrations: defineAsyncComponent(() => import('@/admin/AdminIntegrations.vue')),
  users: defineAsyncComponent(() => import('@/admin/AdminUsers.vue')),
  audit: defineAsyncComponent(() => import('@/admin/AdminAudit.vue')),
  reports: defineAsyncComponent(() => import('@/admin/AdminReports.vue')),
  seo: defineAsyncComponent(() => import('@/admin/AdminSeo.vue')),
  monitoring: defineAsyncComponent(() => import('@/admin/AdminMonitoring.vue')),
  ai: defineAsyncComponent(() => import('@/admin/AdminAssistant.vue')),
}
type Section = keyof typeof components
const icons = {
  dashboard: LayoutDashboard,
  transactions: ReceiptText,
  reconciliation: WalletCards,
  channels: Handshake,
  content: PanelsTopLeft,
  campaigns: Megaphone,
  integrations: Cable,
  users: UsersRound,
  audit: ClipboardCheck,
  reports: ChartNoAxesColumn,
  seo: ArrowLeftRight,
  monitoring: Activity,
  ai: Bot,
}
const route = useRoute()
const { to, switchLocale } = useDoor()
const { l, t, tx } = useLocalized()
const { apiLogOpen } = useUi()
const title = { ar: 'لوحة الإدارة', en: 'Administration' }
const menuOpen = ref(false)
const sectionHeading = ref<HTMLElement | null>(null)
const selected = computed(() => {
  const key = String(route.params.section || 'dashboard')
  return Object.hasOwn(components, key) ? key as Section : undefined
})
useTitle(() => selected.value && selected.value !== 'dashboard'
  ? `${tx(adminSections[selected.value])} · ${tx(title)}`
  : tx(title))

watch(() => route.path, async () => {
  menuOpen.value = false
  await nextTick()
  sectionHeading.value?.focus({ preventScroll: true })
})

const sections = Object.entries(adminSections) as [Section, { ar: string; en: string; access?: AdminCapability[] }][]
const visible = (role?: AdminRole) => sections.filter(([, item]) => !item.access || item.access.some((right) => hasPermission({ adminRole: role }, right)))
const target = (id: Section) => to(id === 'dashboard' ? 'admin' : `admin/${id}`)

function selectSection(id: Section) {
  if (menuOpen.value && selected.value === id) {
    menuOpen.value = false
    sectionHeading.value?.focus({ preventScroll: true })
  }
}
</script>

<template>
  <WorkspaceGate role="admin" :title="title" standalone>
    <template #sign-in-heading>
      <div class="admin-sign-in-heading">
        <span class="admin-mark"><ShieldCheck :size="23" aria-hidden="true" /></span>
        <h1 tabindex="-1">{{ tx(title) }}</h1>
      </div>
    </template>
    <template #sign-in-actions>
      <div class="admin-sign-in-actions">
        <RouterLink :to="to('')"><House :size="16" aria-hidden="true" />{{ l('الموقع العام', 'View site') }}</RouterLink>
        <RouterLink :to="switchLocale" :lang="l('en', 'ar')"><Globe :size="16" aria-hidden="true" />{{ l('English', 'العربية') }}</RouterLink>
      </div>
    </template>
    <template #default="{ actor, leave }">
      <div class="admin-workspace">
        <aside class="admin-rail">
          <div class="admin-identity">
            <span class="admin-mark"><ShieldCheck :size="21" aria-hidden="true" /></span>
            <div>
              <p class="admin-name">{{ tx(title) }}</p>
              <p class="admin-demo-label">{{ t('ribbon.label') }}</p>
            </div>
          </div>
          <nav class="admin-nav" :aria-label="l('التنقّل في لوحة الإدارة', 'Administration navigation')">
            <button type="button" class="admin-menu-toggle" aria-controls="admin-links" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
              <span>{{ l('أقسام الإدارة', 'Administration sections') }}</span>
              <ChevronDown :size="18" aria-hidden="true" />
            </button>
            <ul id="admin-links" class="admin-links" :class="{ 'admin-links--open': menuOpen }">
              <li v-for="[id, item] in visible(actor.adminRole)" :key="id">
                <RouterLink :to="target(id)" :aria-current="selected === id ? 'page' : undefined" @click="selectSection(id)">
                  <component :is="icons[id]" :size="17" :stroke-width="1.8" aria-hidden="true" />
                  {{ tx(item) }}
                </RouterLink>
              </li>
            </ul>
          </nav>
          <div class="admin-utilities">
            <p class="admin-actor">{{ tx(actor) }}</p>
            <div class="admin-actions">
              <RouterLink :to="to('')"><House :size="16" aria-hidden="true" />{{ l('الموقع العام', 'View site') }}</RouterLink>
              <RouterLink :to="switchLocale" :lang="l('en', 'ar')"><Globe :size="16" aria-hidden="true" />{{ l('English', 'العربية') }}</RouterLink>
              <button type="button" :aria-expanded="apiLogOpen" aria-controls="api-log" @click="apiLogOpen = !apiLogOpen">
                <SquareTerminal :size="16" aria-hidden="true" />{{ t('ribbon.api') }}
              </button>
              <button type="button" @click="leave">
                <LogOut :size="16" aria-hidden="true" />{{ l('سجّل الخروج', 'Sign out') }}
              </button>
            </div>
          </div>
        </aside>
        <section v-if="selected && visible(actor.adminRole).some(([id]) => id === selected)" class="admin-body" aria-labelledby="admin-section-heading">
          <h1 id="admin-section-heading" ref="sectionHeading" class="admin-title" tabindex="-1">{{ tx(adminSections[selected]) }}</h1>
          <component :is="components[selected]" v-bind="selected === 'dashboard' ? { role: actor.adminRole } : {}" />
        </section>
        <section v-else class="admin-body" aria-labelledby="admin-section-heading">
          <h1 id="admin-section-heading" ref="sectionHeading" class="admin-title" tabindex="-1">{{ l('هذه الشاشة غير متاحة لهذا الدور', 'This screen is unavailable to this role') }}</h1>
          <RouterLink :to="to('admin')" class="btn btn-ink">{{ l('ارجع إلى المؤشرات', 'Return to overview') }}</RouterLink>
        </section>
      </div>
    </template>
  </WorkspaceGate>
</template>

<style src="@/styles/admin.css"></style>
