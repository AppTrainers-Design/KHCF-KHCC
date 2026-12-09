<script setup lang="ts">
import DemoRibbon from '@/components/layout/DemoRibbon.vue'

// Hash routing owns the URL fragment, so the skip link moves focus itself.
function skipToContent() {
  document.getElementById('main')?.focus()
}
</script>

<template>
  <button type="button" class="skip-link" @click="skipToContent">{{ $t('a11y.skip') }}</button>
  <DemoRibbon />
  <main id="main" tabindex="-1" class="outline-none">
    <RouterView />
  </main>
</template>

<style scoped>
.skip-link {
  position: fixed;
  inset-inline-start: 16px;
  top: -60px;
  z-index: 60;
  padding: 10px 16px;
  border-radius: 6px;
  background: var(--color-brand-900);
  color: #fff;
  font-weight: 600;
  transition: top 0.2s var(--ease-out);
}
.skip-link:focus-visible {
  top: 12px;
}
</style>
