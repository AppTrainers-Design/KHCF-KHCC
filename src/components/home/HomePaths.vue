<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { paths } from '@/data/landing'

/** Figma V2 · Patient and donor entry paths: the Center for patients, the Foundation for donors. */
const { tx } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="kh-page section" aria-labelledby="home-paths">
    <h2 id="home-paths" class="title">{{ tx(paths.title) }}</h2>
    <ul class="list">
      <li v-for="item in paths.items" :key="item.id">
        <RouterLink :to="to(item.path)" class="path">
          <span class="path-title">{{ tx(item.title) }}</span>
          <span class="path-text">{{ tx(item.text) }}</span>
          <span class="path-cta" :class="{ accent: item.accent }">
            {{ tx(item.cta) }} <span class="arrow" aria-hidden="true">←</span>
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-block: 24px;
}
.title {
  font-size: 1.5rem;
  line-height: 2.375rem;
  font-weight: 700;
}
.list {
  display: grid;
  gap: 12px;
}
.path {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  padding: 14px;
  border: 1px solid var(--color-kh-card-line);
  border-radius: var(--radius-kh-16);
  background: #fff;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}
.path:hover {
  border-color: var(--color-kh-line);
  box-shadow: var(--shadow-kh-lift);
}
.path-title {
  font-size: 1.125rem;
  line-height: 1.8125rem;
  font-weight: 700;
}
.path-text {
  font-size: 0.875rem;
  line-height: 1.5rem;
  font-weight: 500;
  color: var(--color-kh-body);
}
.path-cta {
  font-size: 0.9375rem;
  line-height: 1.5rem;
  font-weight: 700;
}
.path-cta.accent {
  color: var(--color-kh-primary);
}
.path:hover .path-cta {
  text-decoration: underline;
}
.arrow {
  display: inline-block;
}
.arrow:dir(ltr) {
  transform: scaleX(-1);
}

/* Phones: the 390 frame sets these cards 20px in from the edges. */
@media (width < 48rem) {
  .section {
    padding-inline: 20px;
  }
}
@media (width >= 48rem) {
  .list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (width >= 64rem) {
  .section {
    gap: 12px;
    padding-block: 20px 12px;
  }
  .title {
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
  /* 16 × 20 inside the 1px card line (Figma counts the stroke in the 128px card). */
  .path {
    gap: 5px;
    padding: 16px 20px;
  }
  .path-title {
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
  .path-text {
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .path-cta {
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
}

@media (48rem <= width < 64rem) {
  .section { padding-block: 36px; gap: 18px; }
  .path { min-height: 152px; }
}
@media (prefers-reduced-motion: no-preference) {
  .section:not(:focus-within) { animation: paths-in .55s .24s ease-out backwards; }
}
@keyframes paths-in { from { opacity: 0; } }
</style>
