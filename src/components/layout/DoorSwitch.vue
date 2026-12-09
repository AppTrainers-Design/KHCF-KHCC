<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { HOME_PATH, DOMAINS, type Door } from '@/data/site'

/** The two doors of the platform. The current one is cut from the same limestone as the page. */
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
  border-radius: 3px;
  background: rgb(3 40 60 / 0.35);
  box-shadow: inset 0 1px 3px rgb(2 22 34 / 0.45);
}
.door {
  display: inline-grid;
  place-items: center;
  min-height: 38px;
  padding: 0 14px;
  border-radius: 2px;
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
  box-shadow: inset 0 1px 0 rgb(255 252 244 / 0.9), 0 1px 0 rgb(2 22 34 / 0.3);
}
.door:focus-visible {
  outline-color: var(--color-sun-400);
}
</style>
