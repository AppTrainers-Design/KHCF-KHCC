<script setup lang="ts">
import { ArrowLeft, ArrowRight, Ribbon } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import type { CourseBlock } from '@/data/home'
import StonePlate from './StonePlate.vue'

/** One limestone block in a course: heading, a line or a list, its action and its engraved plate. */
const props = defineProps<{ block: CourseBlock; alt?: boolean }>()
const { tx, isAr } = useLocalized()
const { to } = useDoor()
const accent = props.block.tone && props.block.tone !== 'sun' ? `accent-${props.block.tone}` : ''
</script>

<template>
  <article
    class="stone block"
    :class="[{ 'stone--alt': alt, 'stone--sun': block.tone === 'sun', compact: block.compact }, accent]"
  >
    <h3 class="flex items-start gap-2 text-[1.35rem] font-bold leading-snug text-ink-900">
      <Ribbon v-if="accent" :size="24" :stroke-width="2.25" aria-hidden="true" class="ribbon" />
      {{ tx(block.title) }}
    </h3>
    <p v-if="!block.compact" class="mt-2 text-[15.5px] leading-7 text-ink-700">{{ tx(block.text) }}</p>
    <ul v-if="block.points" class="points">
      <li v-for="(point, i) in block.points" :key="i">{{ tx(point) }}</li>
    </ul>
    <RouterLink :to="to(block.path)" class="cta" :class="block.tone === 'sun' ? 'btn btn-sun' : 'link'">
      {{ tx(block.cta) }}
      <component :is="isAr ? ArrowLeft : ArrowRight" :size="17" aria-hidden="true" />
    </RouterLink>
    <StonePlate :plate="block.plate" />
  </article>
</template>

<style scoped>
.block {
  display: flex;
  flex-direction: column;
  padding: 26px 24px 16px;
  min-height: 100%;
}
.compact {
  padding-top: 22px;
}
.compact h3 {
  font-size: 1.2rem;
}
.cta {
  align-self: flex-start;
  margin-top: 18px;
}
.cta.link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
}
/* A list cut as a run of engraved lines. */
.points {
  margin-top: 14px;
  border-top: 1px solid var(--color-stone-400);
}
.points li {
  padding: 9px 0;
  border-bottom: 1px solid var(--color-stone-400);
  font-weight: 600;
  font-size: 15px;
  color: var(--color-ink-900);
}
/* Campaign accents: the awareness ribbon itself, in the campaign's colour. */
.ribbon {
  flex: none;
  margin-top: 3px;
}
.accent-pink h3,
.accent-pink .cta {
  color: var(--color-pink-700);
}
.accent-pink .cta {
  text-decoration-color: rgb(156 18 73 / 0.35);
}
.accent-gold h3,
.accent-gold .cta {
  color: var(--color-gold-800);
}
</style>
