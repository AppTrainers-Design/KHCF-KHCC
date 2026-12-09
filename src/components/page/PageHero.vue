
<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { useRoute } from 'vue-router'
import { Ribbon } from 'lucide-vue-next'
import { useLocalized, type L10n } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { trailOf } from '@/data/pages'
import CitySkyline from '@/components/stone/CitySkyline.vue'

/**
 * The top of every inner page: the same sky and skyline as the homes, a trail back to the
 * door's home, and the page's name carved into one plaque. A `side` slot sets a second block
 * beside it (an action, a photo, a figure).
 */
const props = defineProps<{ title: L10n; lede?: L10n; tone?: 'pink' | 'gold' }>()
const { tx, t } = useLocalized()
const { door, to } = useDoor()
const route = useRoute()
const slots = useSlots()

const here = computed(() => route.path.replace(/^\/(ar|en)\/?/, ''))
const trail = computed(() => trailOf(here.value, door.value).filter((c) => c.path !== here.value))
</script>

<template>
  <section class="sky on-sky" aria-labelledby="page-title">
    <CitySkyline />
    <div class="container-page hero">
      <nav :aria-label="t('page.trail')" class="trail">
        <ol>
          <li v-for="c in trail" :key="c.path">
            <RouterLink :to="to(c.path)">{{ tx(c.title) }}</RouterLink>
          </li>
          <li aria-current="page">{{ tx(props.title) }}</li>
        </ol>
      </nav>
      <div class="courses">
        <div class="stone plaque" :class="[tone ? `accent-${tone}` : '', slots.side ? 'with-side' : '']">
          <h1 id="page-title" class="font-display carved title">
            <Ribbon v-if="tone" :size="34" :stroke-width="2.25" aria-hidden="true" class="ribbon" />
            {{ tx(props.title) }}
          </h1>
          <p v-if="lede" class="lede">{{ tx(lede) }}</p>
          <slot />
        </div>
        <div v-if="slots.side" class="side">
          <slot name="side" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sky {
  position: relative;
  overflow: hidden;
  padding-top: clamp(14px, 2.4vw, 26px);
  background: linear-gradient(180deg, var(--color-brand-700) 0%, var(--color-brand-600) 62%);
}
.hero {
  position: relative;
  padding-bottom: clamp(40px, 6vw, 72px);
}
.trail ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 0;
  margin-bottom: 14px;
  font-size: 14px;
  font-weight: 500;
  color: rgb(255 255 255 / 0.86);
}
.trail li {
  display: inline-flex;
  align-items: center;
}
.trail li + li::before {
  content: '/';
  margin-inline: 10px;
  color: rgb(255 255 255 / 0.5);
}
.trail a {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  color: #fff;
  text-decoration: underline;
  text-decoration-color: rgb(255 255 255 / 0.4);
}
.trail a:hover {
  text-decoration-color: #fff;
}
.trail [aria-current] {
  color: rgb(255 255 255 / 0.86);
}
.courses {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
}
.plaque {
  grid-column: 1 / -1;
  padding: clamp(24px, 3.4vw, 44px);
}
.side {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
@media (width >= 64rem) {
  .plaque {
    grid-column: span 9;
  }
  .plaque.with-side {
    grid-column: span 8;
  }
  .side {
    grid-column: span 4;
  }
}
.title {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: clamp(2.1rem, 4.4vw, 3.4rem);
  font-weight: 700;
  line-height: 1.2;
}
.ribbon {
  flex: none;
  margin-top: 0.2em;
}
.accent-pink .title {
  color: var(--color-pink-700);
}
.accent-gold .title {
  color: var(--color-gold-800);
}
.lede {
  margin-top: 14px;
  max-width: 60ch;
  font-size: clamp(1.02rem, 1.4vw, 1.14rem);
  line-height: 1.9;
  color: var(--color-ink-700);
}
</style>
