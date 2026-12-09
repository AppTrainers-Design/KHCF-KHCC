<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useDoctors } from '@/composables/useDoctors'
import type { Doctor } from '@/data/doctors'
import StonePlate from '@/components/stone/StonePlate.vue'

/** One demo doctor in the directory: name, role, focus and clinic days, the profile one tap away. */
const props = defineProps<{ doctor: Doctor; alt?: boolean }>()
const { t, tx } = useLocalized()
const { to } = useDoor()
const { role, languages, days, plate } = useDoctors()
</script>

<template>
  <article class="stone card" :class="{ 'stone--alt': alt }">
    <h3 class="text-[1.25rem] font-bold leading-snug">
      <RouterLink :to="to(`khcc/doctors/${props.doctor.id}`)" class="name">{{ tx(doctor.name) }}</RouterLink>
    </h3>
    <p class="mt-1 text-[14.5px] font-semibold text-ink-700">{{ role(doctor) }}</p>
    <ul class="focus">
      <li v-for="(f, i) in doctor.focus" :key="i">{{ tx(f) }}</li>
    </ul>
    <dl class="facts">
      <div><dt>{{ t('doctors.languages') }}</dt><dd>{{ languages(doctor) }}</dd></div>
      <div><dt>{{ t('doctors.clinics') }}</dt><dd>{{ days(doctor) }}</dd></div>
    </dl>
    <StonePlate :plate="plate(doctor)" />
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 22px 22px 14px;
  min-height: 100%;
}
.name {
  color: var(--color-ink-900);
}
/* The whole block opens the profile. */
.name::after {
  content: '';
  position: absolute;
  inset: 0;
}
.card:hover .name {
  text-decoration: underline;
  text-decoration-color: var(--color-stone-600);
}
.card:has(.name:focus-visible) {
  outline: 2.5px solid var(--color-brand-600);
  outline-offset: 3px;
}
.name:focus-visible {
  outline: none;
}
.focus {
  margin-top: 12px;
  border-top: 1px solid var(--color-stone-400);
}
.focus li {
  padding: 7px 0;
  border-bottom: 1px solid var(--color-stone-400);
  font-size: 14.5px;
  font-weight: 600;
}
.facts {
  display: grid;
  gap: 6px;
  margin-top: 12px;
  font-size: 14px;
}
.facts div {
  display: flex;
  gap: 6px;
}
.facts dt {
  color: var(--color-stone-800);
  font-weight: 600;
}
.facts dt::after {
  content: ':';
}
.facts dd {
  color: var(--color-ink-900);
}
</style>
