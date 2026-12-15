<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized, type L10n } from '@/composables/useLocalized'

defineProps<{ title: L10n; caption: L10n; action: L10n; path: string }>()
const { to } = useDoor()
const { tx } = useLocalized()
</script>

<template>
  <section class="banner">
    <div class="kh-main-container banner-inner">
      <div>
        <h2 class="kh-title">{{ tx(title) }}</h2>
        <p>{{ tx(caption) }}</p>
      </div>
      <RouterLink :to="to(path)" class="kh-btn">
        {{ tx(action) }}<ArrowLeft class="kh-flip" :size="22" aria-hidden="true" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.banner { background: linear-gradient(to left, #06488f, #168ed5); color: #fff; }
.banner:dir(ltr) { background: linear-gradient(to right, #06488f, #168ed5); }
.banner-inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 18px 32px; padding-block: 32px; min-height: 158px; }
.kh-title { color: #fff; }
p { color: #ebf5ff; }
.kh-btn { min-height: 54px; min-width: min(232px, 100%); padding-inline: 22px; background: #fff; color: var(--color-kh-primary); }
</style>
