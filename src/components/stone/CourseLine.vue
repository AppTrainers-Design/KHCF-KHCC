<script setup lang="ts">
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { DOMAINS, HOME_PATH, type Door } from '@/data/site'

/**
 * One unbroken course line along the base of the facade. The thick segment marks the door the
 * visitor stands at; the other end leads to the second institution on the same platform.
 */
defineProps<{ current: Door }>()
const { t, isAr } = useLocalized()
const { to } = useDoor()
const doors: Door[] = ['khcf', 'khcc']
</script>

<template>
  <nav class="course vt-course" :class="`at-${current}`" :aria-label="t('door.label')">
    <RouterLink
      v-for="d in doors"
      :key="d"
      :to="to(HOME_PATH[d])"
      class="end"
      :class="[`end-${d}`, { now: d === current }]"
      :aria-current="d === current ? 'page' : undefined"
    >
      <span v-if="d === current" class="now-bar vt-now" aria-hidden="true" />
      <span v-if="d === current" class="here">{{ t('door.here') }}</span>
      <span class="name">{{ t(`brand.${d}`) }}</span>
      <span class="domain" dir="ltr">{{ DOMAINS[d] }}</span>
      <component :is="isAr ? ArrowLeft : ArrowRight" v-if="d !== current" :size="16" aria-hidden="true" />
    </RouterLink>
  </nav>
</template>

<style scoped>
.course {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: 10px;
  padding-top: 14px;
  color: var(--color-kh-body);
}
/* The course itself: unbroken across both doors. */
.course::before {
  content: '';
  position: absolute;
  inset-inline: 0;
  top: 0;
  height: 2px;
  background: var(--color-kh-line);
}
.end {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  min-height: 44px;
  padding-bottom: 14px;
  font-size: 14px;
  line-height: 1.3;
}
.at-khcf .end-khcf {
  grid-column: 1 / span 8;
}
.at-khcf .end-khcc {
  grid-column: 9 / span 4;
}
.at-khcc .end-khcf {
  grid-column: 1 / span 4;
}
.at-khcc .end-khcc {
  grid-column: 5 / span 8;
}
.now-bar {
  position: absolute;
  inset-inline: 0;
  top: -16px;
  height: 6px;
  border-radius: 999px;
  background: var(--color-kh-primary);
}
.here {
  padding: 2px 8px;
  border-radius: var(--radius-kh-8);
  background: var(--color-stone-100);
  color: var(--color-ink-900);
  font-weight: 700;
  font-size: 13px;
}
.name {
  font-weight: 600;
}
.now .name {
  font-weight: 700;
}
.domain {
  opacity: 0.92;
  font-variant-numeric: tabular-nums;
}
a.end:not(.now):hover .name {
  text-decoration: underline;
  text-underline-offset: 0.3em;
}
@media (width < 64rem) {
  .course .end {
    grid-column: span 6 !important;
  }
  .end-khcc {
    justify-content: flex-end;
    text-align: end;
  }
  .name {
    display: none;
  }
}
</style>
