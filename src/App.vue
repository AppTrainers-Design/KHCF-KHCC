<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import DemoRibbon from '@/components/layout/DemoRibbon.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import ApiLogDrawer from '@/components/layout/ApiLogDrawer.vue'
import ToastRegion from '@/components/layout/ToastRegion.vue'
import { useDoor } from '@/composables/useDoor'
import { promoteScheduledPages } from '@/services/content'

const { app } = useDoor()
const route = useRoute()
const admin = computed(() => route.name === 'admin')
const compactFooter = computed(() => route.name === 'gift-preview' || route.name === 'pay' || route.name === 'receipt' ||
  (route.name === 'donate' && ['step', 'amount', 'freq', 'purpose', 'campaign', 'edit'].some((key) => key in route.query)))
let scheduleTimer: number | undefined
onMounted(() => {
  promoteScheduledPages()
  scheduleTimer = window.setInterval(promoteScheduledPages, 2000)
})
onUnmounted(() => window.clearInterval(scheduleTimer))

// Hash routing owns the URL fragment, so the skip link moves focus itself.
function skipToContent() {
  document.getElementById('main')?.focus()
}
</script>

<template>
  <button type="button" class="skip-link" @click="skipToContent">{{ $t('a11y.skip') }}</button>
  <DemoRibbon v-if="!admin" />
  <SiteHeader v-if="!app && !admin && !route.meta.portal" />
  <main id="main" tabindex="-1" class="outline-none">
    <RouterView />
  </main>
  <SiteFooter v-if="!app && !admin && !route.meta.portal" :flush="route.name === 'home'" :compact="compactFooter" />
  <ApiLogDrawer />
  <ToastRegion />
</template>

<style scoped>
#main { container: flow / inline-size; }

.skip-link {
  position: fixed;
  inset-inline-start: 16px;
  top: -60px;
  z-index: 60;
  padding: 10px 16px;
  border-radius: var(--radius-kh-8);
  background: var(--color-sun-400);
  color: var(--color-ink-900);
  font-weight: 700;
  transition: top 0.2s var(--ease-out);
}
.skip-link:focus-visible {
  top: 12px;
}
</style>
