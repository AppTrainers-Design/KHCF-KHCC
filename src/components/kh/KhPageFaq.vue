<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized, type L10n } from '@/composables/useLocalized'

defineProps<{ questions: { label: L10n; path: string; action: L10n }[] }>()
const { to } = useDoor()
const { tx, l } = useLocalized()
</script>

<template>
  <section class="kh-main-container faqs">
    <h2 class="kh-title">{{ l('أسئلة شائعة', 'Frequently asked questions') }}</h2>
    <details v-for="item in questions" :key="item.label.ar">
      <summary>{{ tx(item.label) }}<ChevronDown :size="20" aria-hidden="true" /></summary>
      <RouterLink :to="to(item.path)">{{ tx(item.action) }}</RouterLink>
    </details>
  </section>
</template>

<style scoped>
.faqs { padding-block: 40px; }
h2 { margin-block-end: 18px; }
details { border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-12); margin-block: 10px; overflow: hidden; }
summary { display: flex; justify-content: space-between; align-items: center; gap: 16px; list-style: none; padding: 14px 20px; font-weight: 700; cursor: pointer; }
summary::-webkit-details-marker { display: none; }
details[open] summary svg { transform: rotate(180deg); }
details a { display: block; padding: 0 20px 14px; color: var(--color-kh-primary); text-decoration: underline; }
</style>
