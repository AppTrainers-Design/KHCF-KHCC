<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'

const { t, locale } = useLocalized()
</script>

<template>
  <section class="container-page py-24 text-center">
    <p class="text-[14px] font-semibold text-brand-700">{{ t('brand.pair') }} · {{ t('brand.platform') }}</p>
    <h1 class="mt-3 text-[2rem] font-bold">{{ t('soon.title') }}</h1>
    <p class="mx-auto mt-3 max-w-[52ch] leading-8 text-ink-700">{{ t('soon.text') }}</p>
    <RouterLink :to="`/${locale}`" class="mt-6 inline-block font-semibold text-brand-700 underline">{{ t('soon.back') }}</RouterLink>
  </section>
</template>
