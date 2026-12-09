<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import logo from '@/assets/brand/khcf-khcc-logo.png'

/**
 * The brand plate: the joint KHCF · KHCC logo, set on a limestone tablet so the full-colour
 * mark stays legible on the blue header.
 */
const { t } = useLocalized()
</script>

<template>
  <span class="stone stone--pale brand-plate">
    <img :src="logo" :alt="`${t('brand.khcf')} · ${t('brand.khcc')}`" width="376" height="72" />
  </span>
</template>

<style scoped>
.brand-plate {
  display: inline-flex;
  align-items: center;
  padding: 7px 12px;
  box-shadow: var(--shadow-block-sky);
}
img {
  display: block;
  width: auto;
  height: 42px;
}
@media (width < 44rem) {
  .brand-plate {
    padding: 6px 9px;
  }
  img {
    height: 32px;
  }
}
</style>
