<script setup lang="ts">
import { useDoor } from '@/composables/useDoor'
import { useLocalized, type L10n } from '@/composables/useLocalized'
import KhIcon from './KhIcon.vue'

defineProps<{ title: L10n; steps: { title: L10n; caption: L10n; icon?: string }[]; action?: { label: L10n; path: string }; note?: L10n }>()
const { to } = useDoor()
const { tx, num } = useLocalized()
</script>

<template>
  <section class="kh-main-container steps">
    <h2 class="kh-title">{{ tx(title) }}</h2>
    <ol :style="{ '--step-count': steps.length }">
      <li v-for="(step, index) in steps" :key="step.title.ar">
        <span class="step-icon"><KhIcon v-if="step.icon" :name="step.icon" /><span v-else>{{ num(index + 1) }}</span></span>
        <h3>{{ tx(step.title) }}</h3>
        <p>{{ tx(step.caption) }}</p>
      </li>
    </ol>
    <div v-if="action" class="steps-action">
      <RouterLink :to="to(action.path)" class="kh-btn kh-btn--primary">{{ tx(action.label) }}</RouterLink>
    </div>
    <p v-if="note" class="note">{{ tx(note) }}</p>
  </section>
</template>

<style scoped>
.steps { padding-block: 46px; }
ol { position: relative; display: grid; gap: 18px 24px; margin-block: 26px; }
li { position: relative; display: grid; align-content: start; justify-items: center; gap: 7px; padding: 14px; text-align: center; }
.step-icon { display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: var(--color-kh-sky); color: var(--color-kh-primary); font-weight: 800; }
li:nth-child(2) .step-icon { background: var(--color-kh-mint); }
li:nth-child(3) .step-icon { background: var(--color-kh-lilac); }
li:nth-child(4) .step-icon { background: var(--color-kh-peach); }
h3 { font-weight: 700; font-size: var(--text-kh-emphasis); }
p { color: var(--color-kh-body); }
.note { background: var(--color-kh-fog); border-radius: var(--radius-kh-12); padding: 12px 20px; }
.steps-action { text-align: center; }
@media (width >= 36rem) { ol { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (width >= 64rem) {
  ol { grid-template-columns: repeat(var(--step-count), minmax(0, 1fr)); }
  ol::before { content: ''; position: absolute; inset: 39px calc(50% / var(--step-count)) auto; border-block-start: 1px dashed var(--color-kh-line); }
}
</style>
