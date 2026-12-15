<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { Clock3 } from 'lucide-vue-next'
import { HOME_PATH } from '@/data/site'

const { t } = useLocalized()
const { door, to } = useDoor()
</script>

<template>
  <section class="kh bg-kh-fog px-5 py-14 sm:py-20">
    <div class="mx-auto max-w-[44rem]">
      <div class="stone px-7 py-10 text-center sm:px-12">
        <Clock3 class="mx-auto mb-5 rounded-full bg-kh-sky p-4 text-kh-primary" :size="68" aria-hidden="true" />
        <h1 class="kh-title">{{ t('soon.title') }}</h1>
        <p class="mx-auto mt-3 max-w-[48ch] leading-8 text-ink-700">{{ t('soon.text') }}</p>
        <RouterLink :to="to(HOME_PATH[door])" class="kh-btn kh-btn--primary mt-7">{{ t('soon.back') }}</RouterLink>
      </div>
    </div>
  </section>
</template>
