<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useRoute } from 'vue-router'
import { isPortalView, type NavKey, type PortalView } from '@/data/khPortal'
import PortalShell from '@/components/portal/PortalShell.vue'
import PortalAuth from '@/components/portal/PortalAuth.vue'
import PortalDashboard from '@/components/portal/PortalDashboard.vue'
import PortalAccount from '@/components/portal/PortalAccount.vue'
import PortalAppointments from '@/components/portal/PortalAppointments.vue'
import PortalBooking from '@/components/portal/PortalBooking.vue'
import PortalLab from '@/components/portal/PortalLab.vue'
import PortalImaging from '@/components/portal/PortalImaging.vue'
import PortalReports from '@/components/portal/PortalReports.vue'
import PortalMedicines from '@/components/portal/PortalMedicines.vue'
import PortalTeam from '@/components/portal/PortalTeam.vue'
import PortalDocuments from '@/components/portal/PortalDocuments.vue'
import PortalRequests from '@/components/portal/PortalRequests.vue'
import PortalNewRequest from '@/components/portal/PortalNewRequest.vue'
import PortalRequest from '@/components/portal/PortalRequest.vue'
import ComingSoon from './ComingSoon.vue'
import '@/styles/kh-portal.css'

/** Figma "بوابة المريض • Patient Portal": one page, one view per frame, under khcc/patients/portal/… */
const route = useRoute()
const view = computed(() => {
  const rest = route.params.view
  return (Array.isArray(rest) ? rest.join('/') : rest ?? '').replace(/\/$/, '')
})

type Screen = { component: Component; nav?: NavKey; props?: Record<string, unknown> }
const SCREENS: Record<PortalView, Screen> = {
  '': { component: PortalDashboard, nav: 'home' },
  'sign-in': { component: PortalAuth, props: { mode: 'sign-in' } },
  register: { component: PortalAuth, props: { mode: 'register' } },
  verify: { component: PortalAuth, props: { mode: 'verify' } },
  account: { component: PortalAccount, nav: 'settings' },
  appointments: { component: PortalAppointments, nav: 'appointments' },
  'appointments/book': { component: PortalBooking, nav: 'appointments', props: { done: false } },
  'appointments/confirmed': { component: PortalBooking, nav: 'appointments', props: { done: true } },
  lab: { component: PortalLab, nav: 'lab' },
  imaging: { component: PortalImaging, nav: 'imaging' },
  reports: { component: PortalReports, nav: 'reports' },
  medicines: { component: PortalMedicines, nav: 'medicines' },
  team: { component: PortalTeam, nav: 'team' },
  documents: { component: PortalDocuments, nav: 'documents' },
  requests: { component: PortalRequests, nav: 'requests' },
  'requests/new': { component: PortalNewRequest, nav: 'requests' },
  'requests/new/local': { component: PortalRequest, nav: 'requests', props: { track: 'local', step: 'form' } },
  'requests/new/local/review': { component: PortalRequest, nav: 'requests', props: { track: 'local', step: 'review' } },
  'requests/new/local/sent': { component: PortalRequest, nav: 'requests', props: { track: 'local', step: 'sent' } },
  'requests/DEMO-2048': { component: PortalRequest, nav: 'requests', props: { track: 'local', step: 'status' } },
  'requests/new/international': { component: PortalRequest, nav: 'requests', props: { track: 'international', step: 'form' } },
  'requests/new/international/review': { component: PortalRequest, nav: 'requests', props: { track: 'international', step: 'review' } },
  'requests/new/international/sent': { component: PortalRequest, nav: 'requests', props: { track: 'international', step: 'sent' } },
  'requests/INT-DEMO-24': { component: PortalRequest, nav: 'requests', props: { track: 'international', step: 'status' } },
}
const screen = computed(() => (isPortalView(view.value) ? SCREENS[view.value] : undefined))
</script>

<template>
  <template v-if="screen">
    <PortalShell v-if="screen.nav" :active="screen.nav" :focus="view.startsWith('requests/')" :foot="view.startsWith('requests/') || view === 'account'">
      <component :is="screen.component" :key="view" v-bind="screen.props" />
    </PortalShell>
    <component :is="screen.component" v-else :key="view" v-bind="screen.props" />
  </template>
  <ComingSoon v-else />
</template>
