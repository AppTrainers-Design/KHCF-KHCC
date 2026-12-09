<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from 'vue'
import { useRoute } from 'vue-router'
import WorkspaceGate from '@/components/flow/WorkspaceGate.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { adminSections, type AdminCapability, type AdminRole } from '@/data/adminAccess'
import { hasPermission } from '@/services/workspaceIdentity'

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
const route = useRoute()
const { to } = useDoor()
const { l, tx } = useLocalized()
const title = { ar: 'لوحة الإدارة', en: 'Administration' }
const menuOpen = ref(false)
const selected = computed(() => {
  const key = String(route.params.section || 'dashboard')
  return Object.hasOwn(components, key) ? key as Section : undefined
})
useTitle(() => selected.value ? tx(adminSections[selected.value]) : tx(title))

const sections = Object.entries(adminSections) as [Section, { ar: string; en: string; access?: AdminCapability[] }][]
const visible = (role?: AdminRole) => sections.filter(([, item]) => !item.access || item.access.some((right) => hasPermission({ adminRole: role }, right)))
const target = (id: Section) => to(id === 'dashboard' ? 'admin' : `admin/${id}`)
</script>

<template>
  <WorkspaceGate role="admin" :title="title" :lede="{ ar: 'تابع تشغيل قنوات المنصة والتسوية والمحتوى.', en: 'Manage platform channels, reconciliation and content.' }">
    <template #default="{ actor }">
      <div class="admin-workspace">
        <nav class="admin-nav stone stone--pale" :aria-label="l('التنقّل في لوحة الإدارة', 'Administration navigation')">
          <button type="button" class="btn btn-line admin-menu-toggle" aria-controls="admin-links" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
            {{ l('أقسام الإدارة', 'Administration sections') }}
          </button>
          <ul id="admin-links" class="admin-links" :class="{ 'admin-links--open': menuOpen }">
            <li v-for="[id, item] in visible(actor.adminRole)" :key="id">
              <RouterLink :to="target(id)" :aria-current="selected === id ? 'page' : undefined" @click="menuOpen = false">{{ tx(item) }}</RouterLink>
            </li>
          </ul>
        </nav>
        <section v-if="selected && visible(actor.adminRole).some(([id]) => id === selected)" class="admin-body" aria-labelledby="admin-section-heading">
          <h2 id="admin-section-heading" class="admin-title">{{ tx(adminSections[selected]) }}</h2>
          <component :is="components[selected]" v-bind="selected === 'dashboard' ? { role: actor.adminRole } : {}" />
        </section>
        <section v-else class="stone admin-panel">
          <h2 class="admin-title">{{ l('هذه الشاشة غير متاحة لهذا الدور', 'This screen is unavailable to this role') }}</h2>
          <RouterLink :to="to('admin')" class="btn btn-ink mt-4">{{ l('ارجع إلى المؤشرات', 'Return to overview') }}</RouterLink>
        </section>
      </div>
    </template>
  </WorkspaceGate>
</template>

<style src="@/styles/admin.css"></style>
