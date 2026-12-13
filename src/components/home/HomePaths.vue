<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { paths } from '@/data/landing'

/** Figma V2 · Patient and donor entry paths: the Center for patients, the Foundation for donors. */
const { tx } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="kh-container section" aria-labelledby="home-paths">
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
  padding: 15px;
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
  line-height: 1.8rem;
  font-weight: 700;
}
.path-text {
  font-size: 0.9375rem;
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

@media (width >= 48rem) {
  .list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (width >= 64rem) {
  .section {
    gap: 18px;
    padding-block: 36px;
  }
  .title {
    font-size: 2.25rem;
    line-height: 3.6rem;
  }
  .path {
    padding: 20px;
  }
  .path-title {
    font-size: 1.5rem;
    line-height: 2.4rem;
  }
  .path-text {
    font-size: 1.0625rem;
    line-height: 1.7rem;
  }
  .path-cta {
    font-size: 1.125rem;
    line-height: 1.8rem;
  }
}
</style>
