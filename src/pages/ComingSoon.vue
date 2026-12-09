<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { HOME_PATH } from '@/data/site'

/** Sections still being laid: an honest plaque on the sky, with the way back to this door's home. */
const { t } = useLocalized()
const { door, to } = useDoor()
</script>

<template>
  <section class="container-page py-14 sm:py-20">
    <div class="mx-auto max-w-[44rem]">
      <div class="stone px-7 py-10 text-center sm:px-12">
        <h1 class="font-display carved text-[2.6rem] font-bold leading-tight">{{ t('soon.title') }}</h1>
        <p class="mx-auto mt-3 max-w-[48ch] leading-8 text-ink-700">{{ t('soon.text') }}</p>
        <RouterLink :to="to(HOME_PATH[door])" class="btn btn-ink mt-7">{{ t('soon.back') }}</RouterLink>
      </div>
    </div>
  </section>
</template>
