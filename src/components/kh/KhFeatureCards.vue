<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized, type L10n } from '@/composables/useLocalized'
import KhIcon from './KhIcon.vue'

defineProps<{
  title: L10n
  headingLink?: { label: L10n; path: string }
  cards: { photo?: string; icon?: string; title: L10n; caption: L10n; action?: L10n; path: string; meta?: L10n }[]
}>()
const { to } = useDoor()
const { tx } = useLocalized()
</script>

<template>
  <section class="kh-main-container feature-section" :aria-label="tx(title)">
    <div v-if="title.ar || title.en" class="heading">
      <h2 class="kh-title">{{ tx(title) }}</h2>
      <RouterLink v-if="headingLink" :to="to(headingLink.path)">{{ tx(headingLink.label) }} <ArrowLeft class="kh-flip" :size="20" aria-hidden="true" /></RouterLink>
    </div>
    <ul>
      <li v-for="card in cards" :key="card.title.ar">
        <component :is="card.path ? 'RouterLink' : 'article'" :to="card.path ? to(card.path) : undefined" class="card" :class="{ 'card--photo': card.photo }">
          <img v-if="card.photo" :src="card.photo" alt="" width="415" height="202" loading="lazy" />
          <div class="card-copy">
            <span v-if="card.icon" class="card-icon"><KhIcon :name="card.icon" /></span>
            <h3>{{ tx(card.title) }}</h3>
            <p>{{ tx(card.caption) }}</p>
            <p v-if="card.meta" class="card-meta">{{ tx(card.meta) }}</p>
            <span v-if="card.action" class="card-action">
              {{ tx(card.action) }}
              <span class="kh-circle"><ArrowLeft class="kh-flip" :size="21" aria-hidden="true" /></span>
            </span>
          </div>
        </component>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.feature-section { padding-block: 32px; }

.heading { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 20px; margin-block-end: 24px; }
.heading a { display: inline-flex; align-items: center; gap: 8px; color: var(--color-kh-primary); font-weight: 700; }

ul { display: grid; gap: 16px; }

.card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--color-kh-card-line);
  border-radius: var(--radius-kh-16);
  background: #fff;
  box-shadow: var(--shadow-kh-lift);
}

.card img { width: 100%; height: auto; aspect-ratio: 415 / 202; object-fit: cover; }
.card-copy { display: flex; flex: 1; flex-direction: column; gap: 9px; padding: 24px; }
.card h3 { font-size: var(--text-kh-title); line-height: var(--text-kh-title--line-height); font-weight: 700; }
.card p { color: var(--color-kh-body); }
.card-icon { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; color: var(--color-kh-primary); background: var(--color-kh-sky); }
.card-meta { font-size: var(--text-kh-small); }
.card-action { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-block-start: auto; padding-block-start: 8px; color: var(--color-kh-primary); font-weight: 700; }
.card-action .kh-circle { width: 36px; height: 36px; }
.card:hover h3 { color: var(--color-kh-primary); }

@media (width >= 48rem) {
  ul { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (width >= 64rem) {
  .feature-section { padding-block: 46px; }
  .heading { margin-block-end: 26px; }
  ul { gap: 24px; }
  .card--photo { min-height: 380px; }
}
</style>
