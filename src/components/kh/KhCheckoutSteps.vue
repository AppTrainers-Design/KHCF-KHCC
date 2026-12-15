<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'

defineProps<{ step: 1 | 2 | 3 }>()
const { l } = useLocalized()
</script>

<template>
  <ol class="checkout-steps" :aria-label="l('خطوات التبرّع', 'Donation steps')">
    <li v-for="(label, index) in [l('بيانات التبرّع', 'Donation details'), l('المراجعة والدفع', 'Review and payment'), l('التأكيد', 'Confirmation')]" :key="label" :aria-current="index + 1 === step ? 'step' : undefined">
      <span class="number"><Check v-if="index + 1 < step" :size="16" aria-hidden="true" /><template v-else>{{ index + 1 }}</template></span>
      <span>{{ label }}</span>
    </li>
  </ol>
</template>

<style scoped>
.checkout-steps { display: flex; flex-wrap: wrap; justify-content: center; gap: 9px 22px; margin-block: 0 25px; }
li { display: flex; align-items: center; gap: 7px; color: var(--color-kh-muted); font-weight: 700; }
li[aria-current] { color: var(--color-kh-primary); }
.number { display: grid; place-items: center; width: 28px; height: 28px; background: #fff; border: 1px solid var(--color-kh-line); border-radius: 50%; }
li[aria-current] .number { color: #fff; background: var(--color-kh-primary); border-color: var(--color-kh-primary); }
</style>
