<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { HOME_PATH, DOMAINS, type Door } from '@/data/site'

/** Institution switcher */
const { t } = useLocalized()
const { door, to } = useDoor()
const doors: Door[] = ['khcf', 'khcc']
</script>

<template>
  <nav class="doors" :aria-label="t('door.label')">
    <RouterLink
      v-for="d in doors"
      :key="d"
      :to="to(HOME_PATH[d])"
      class="door"
      :class="{ on: door === d }"
      :aria-current="door === d ? 'true' : undefined"
      :title="`${t(`brand.${d}`)} · ${DOMAINS[d]}`"
    >
      {{ t(`door.short.${d}`) }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.doors {
  display: inline-flex;
  padding: 3px;
  gap: 3px;
  background: var(--color-kh-footer);
  border-radius: var(--radius-kh-10);
}
.door {
  display: inline-grid;
  place-items: center;
  min-height: 38px;
  padding: 0 14px;
  border-radius: var(--radius-kh-8);
  font-weight: 700;
  font-size: 14.5px;
  color: #fff;
  transition: background-color 0.2s var(--ease-out);
}
.door:not(.on):hover {
  background: rgb(255 255 255 / 0.12);
}
.door.on {
  background: var(--color-stone-100);
  color: var(--color-ink-900);
  box-shadow: var(--shadow-kh-lift);
}
.door:focus-visible {
  outline-color: var(--color-sun-400);
}
</style>
