<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import type { DocSection } from '@/data/docs'

/** A page's body, cut into one pale plaque: headed sections of prose, lists and numbered steps. */
defineProps<{ sections: DocSection[] }>()
const { tx, num } = useLocalized()
</script>

<template>
  <article class="stone stone--pale doc">
    <section v-for="(s, i) in sections" :key="i" class="part">
      <h2 class="text-[1.45rem] font-bold leading-snug text-ink-900">{{ tx(s.heading) }}</h2>
      <p v-for="(p, j) in s.body ?? []" :key="j" class="mt-3 text-[16.5px] leading-8 text-ink-700">{{ tx(p) }}</p>
      <ul v-if="s.points" class="points">
        <li v-for="(p, j) in s.points" :key="j">{{ tx(p) }}</li>
      </ul>
      <ol v-if="s.steps" class="steps">
        <li v-for="(step, j) in s.steps" :key="j">
          <span class="numeral font-display carved" aria-hidden="true">{{ num(j + 1) }}</span>
          <div>
            <h3 class="font-bold text-ink-900">{{ tx(step.title) }}</h3>
            <p class="mt-1 text-[15.5px] leading-7 text-ink-700">{{ tx(step.text) }}</p>
          </div>
        </li>
      </ol>
    </section>
  </article>
</template>

<style scoped>
.doc {
  padding: clamp(24px, 3.4vw, 44px);
}
.part + .part {
  margin-top: 34px;
  padding-top: 30px;
  border-top: 1px solid var(--color-stone-300);
}
.part p {
  max-width: 66ch;
}
.points {
  margin-top: 14px;
  max-width: 62ch;
  border-top: 1px solid var(--color-stone-300);
}
.points li {
  padding: 11px 0;
  border-bottom: 1px solid var(--color-stone-300);
  font-weight: 600;
  color: var(--color-ink-900);
}
.steps {
  display: grid;
  gap: 18px;
  margin-top: 18px;
}
@media (width >= 48rem) {
  .steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.steps li {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}
.numeral {
  flex: none;
  font-size: 2.6rem;
  font-weight: 700;
  line-height: 1;
}
</style>
