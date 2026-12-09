<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'

const { t } = useLocalized()
</script>

<template>
  <div class="ribbon">
    <p class="container-page py-1.5 text-center text-[12.5px] leading-snug">
      <strong class="font-semibold text-white">{{ t('ribbon.label') }}</strong>
      <span class="long"><span aria-hidden="true"> · </span>{{ t('ribbon.text') }}</span>
    </p>
  </div>
</template>

<style scoped>
.ribbon {
  background: var(--color-brand-950);
  color: var(--color-brand-100);
}
@media (width < 40rem) {
  .long {
    display: none;
  }
}
</style>
