<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { awards } from '@/data/landing'

/** Figma V2 · Awards & Accreditations. */
const { tx } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="awards" aria-labelledby="home-awards">
    <div class="kh-container inner">
      <h2 id="home-awards" class="title">{{ tx(awards.title) }}</h2>
      <p class="text">{{ tx(awards.text) }}</p>
      <ul class="list">
        <li v-for="item in awards.items" :key="item.name" class="card">
          <span class="name" dir="ltr">{{ item.name }}</span>
          <span class="desc">{{ tx(item.text) }}</span>
        </li>
      </ul>
      <RouterLink :to="to(awards.more.path)" class="more">
        {{ tx(awards.more.label) }} <span class="arrow" aria-hidden="true">←</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.awards {
  background: #f5f8fb;
}
.inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding-block: 24px;
}
.title {
  font-size: 1.5rem;
  line-height: 2.375rem;
  font-weight: 700;
}
.text {
  font-size: 0.9375rem;
  line-height: 1.5rem;
  font-weight: 500;
  color: var(--color-kh-body);
}
.list {
  display: grid;
  gap: 12px;
  align-self: stretch;
}
.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px;
  border: 1px solid var(--color-kh-card-line);
  border-radius: var(--radius-kh-16);
  background: #fff;
  text-align: center;
}
.name {
  font-size: 1.5rem;
  line-height: 2.25rem;
  font-weight: 700;
  color: var(--color-kh-primary);
}
.desc {
  font-size: 0.9375rem;
  line-height: 1.5rem;
  font-weight: 500;
}
.more {
  font-size: 0.9375rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: var(--color-kh-primary);
}
.more:hover {
  text-decoration: underline;
}
.arrow {
  display: inline-block;
}
.arrow:dir(ltr) {
  transform: scaleX(-1);
}

@media (width >= 48rem) {
  .list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (width >= 64rem) {
  .inner {
    gap: 18px;
    padding-block: 36px;
  }
  /* Figma keeps the older, taller text boxes here (57.6 / 28.8 / 51.2 / 30.4), so the block stays 373 tall. */
  .title {
    min-height: 3.6rem;
    font-size: var(--text-kh-section);
    line-height: var(--text-kh-section--line-height);
  }
  .text {
    min-height: 1.8rem;
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .card {
    gap: 8px;
    padding: 20px;
  }
  .name {
    min-height: 3.2rem;
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
  .desc {
    min-height: 1.9rem;
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .more {
    min-height: 1.8rem;
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
}
@media (48rem <= width < 64rem) {
  .inner { gap: 18px; padding-block: 36px; }
  .card { min-height: 131px; justify-content: center; }
  .name { font-size: 1.625rem; line-height: 1.4; }
}
</style>
