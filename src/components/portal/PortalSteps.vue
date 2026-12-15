<script setup lang="ts">
import { Check, ChevronLeft } from 'lucide-vue-next'
import { useLocalized, type L10n } from '@/composables/useLocalized'

/** The request flow's step pills (البيانات › المراجعة › النتيجة): earlier steps ticked, the current one filled. */
const props = defineProps<{ steps: L10n[]; current: number }>()
const { tx, l } = useLocalized()
const state = (index: number) => (index < props.current ? 'done' : index === props.current ? 'now' : 'next')
</script>

<template>
  <ol class="steps" :aria-label="l('خطوات الطلب', 'Request steps')">
    <li v-for="(step, i) in steps" :key="step.ar" :class="state(i)" :aria-current="i === current ? 'step' : undefined">
      <ChevronLeft v-if="i" class="kh-flip sep" :size="14" aria-hidden="true" />
      <span class="pill">
        <Check v-if="state(i) === 'done'" :size="14" aria-hidden="true" />
        <span v-else>{{ i + 1 }}</span>
        {{ tx(step) }}
      </span>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
li {
  display: flex;
  align-items: center;
  gap: 6px;
}
.sep {
  color: var(--color-kh-muted);
}
.pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding-inline: 14px;
  border-radius: 99px;
  color: var(--color-kh-body);
  font-size: 0.75rem;
  font-weight: 700;
}
.done .pill {
  color: var(--color-kh-teal);
}
.now .pill {
  background: var(--color-kh-primary);
  color: #fff;
}
</style>
