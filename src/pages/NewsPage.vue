<script setup lang="ts">
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { news } from '@/data/news'
import PageHero from '@/components/page/PageHero.vue'

/** The Foundation's news, newest first, each item one block in the course. */
const { t, tx, date, isAr } = useLocalized()
const { to } = useDoor()
useTitle(() => t('news.title'))
const title = { ar: 'الأخبار', en: 'News' }
const lede = { ar: 'من الحملات والفعاليات وبرامج التوعية.', en: 'From campaigns, events and awareness programmes.' }
</script>

<template>
  <PageHero :title="title" :lede="lede" />
  <section class="container-page body" :aria-label="t('news.title')">
    <ol class="courses">
      <li v-for="(n, i) in news" :key="n.id" class="stone item" :class="[i % 3 === 1 ? 'stone--alt' : '', i === 0 ? 'lead' : '']">
        <h2 class="title text-[1.3rem] font-bold leading-snug">
          <RouterLink :to="to(n.path)" class="name">{{ tx(n.title) }}</RouterLink>
        </h2>
        <p class="meta engraved">
          <time :datetime="n.date">{{ date(n.date, { day: 'numeric', month: 'long', year: 'numeric' }) }}</time>
          <span aria-hidden="true">·</span>
          <span>{{ tx(n.kind) }}</span>
        </p>
        <p class="mt-3 text-[15.5px] leading-7 text-ink-700">{{ tx(n.lede) }}</p>
        <span class="more link" aria-hidden="true">
          {{ t('news.read') }}
          <component :is="isAr ? ArrowLeft : ArrowRight" :size="16" />
        </span>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.body {
  margin-top: clamp(32px, 5vw, 56px);
}
.courses {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
}
.item {
  position: relative;
  display: flex;
  flex-direction: column;
  grid-column: 1 / -1;
  padding: 24px 24px 20px;
}
@media (width >= 40rem) {
  .item {
    grid-column: span 6;
  }
}
@media (width >= 64rem) {
  .item {
    grid-column: span 4;
  }
  .item.lead {
    grid-column: span 8;
  }
  .lead .title {
    font-size: 1.7rem;
  }
}
.title {
  order: 1;
}
.meta {
  order: 2;
  display: flex;
  gap: 8px;
  margin-top: 6px;
  font-size: 13.5px;
  font-weight: 600;
}
.item > p:not(.meta) {
  order: 3;
}
.more {
  order: 4;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 14px;
}
.name {
  color: var(--color-ink-900);
}
.name::after {
  content: '';
  position: absolute;
  inset: 0;
}
.item:hover .name {
  text-decoration: underline;
  text-decoration-color: var(--color-stone-600);
}
.item:has(.name:focus-visible) {
  outline: 2.5px solid var(--color-brand-600);
  outline-offset: 3px;
}
.name:focus-visible {
  outline: none;
}
</style>
