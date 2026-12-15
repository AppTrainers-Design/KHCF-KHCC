<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import type { Plate } from '@/data/home'

/** Card metadata: institution · kind · status. */
defineProps<{ plate: Plate }>()
const { tx, t } = useLocalized()
</script>

<template>
  <div class="plate-slot">
  <dl class="plate engraved">
    <div><dt class="visually-hidden">{{ t('plate.institution') }}</dt><dd dir="ltr">{{ plate[0] }}</dd></div>
    <div><dt class="visually-hidden">{{ t('plate.kind') }}</dt><dd>{{ tx(plate[1]) }}</dd></div>
    <div><dt class="visually-hidden">{{ t('plate.status') }}</dt><dd>{{ tx(plate[2]) }}</dd></div>
  </dl>
  </div>
</template>

<style scoped>
.plate-slot {
  margin-top: auto;
  padding-top: 20px;
}
.plate {
  display: grid;
  grid-template-columns: auto auto 1fr;
  border-top: 1px solid var(--color-stone-400);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.3;
}
.plate > div {
  padding: 9px 12px 2px;
  border-inline-start: 1px solid var(--color-stone-400);
}
.plate > div:first-child {
  padding-inline-start: 0;
  border-inline-start: 0;
}
.plate > div:last-child {
  text-align: end;
  padding-inline-end: 0;
}
.plate:dir(ltr) {
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-size: 11.5px;
}
</style>
