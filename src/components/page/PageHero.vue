
<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { useRoute } from 'vue-router'
import { Ribbon } from 'lucide-vue-next'
import { useLocalized, type L10n } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { trailOf } from '@/data/pages'

const props = defineProps<{ title: L10n; lede?: L10n; tone?: 'pink' | 'gold'; compact?: boolean }>()
const { tx, t } = useLocalized()
const { door, to, app } = useDoor()
const route = useRoute()
const slots = useSlots()

const here = computed(() => route.path.replace(/^\/(ar|en)\/(?:app(?:\/|$))?/, '').replace(/^\/(ar|en)$/, ''))
const trail = computed(() => {
  const ancestors = trailOf(here.value, door.value).filter((entry) => entry.path !== here.value)
  return app.value ? [{ path: '', title: { ar: 'التطبيق', en: 'App home' } }, ...ancestors.slice(1)] : ancestors
})
</script>

<template>
  <section class="sky" :class="{ 'sky--compact': app || compact }" aria-labelledby="page-title">
    <div class="container-page hero">
      <nav v-if="!app || here" :aria-label="t('page.trail')" class="trail">
        <ol>
          <li v-for="c in trail" :key="c.path">
            <RouterLink :to="to(c.path)">{{ tx(c.title) }}</RouterLink>
          </li>
          <li aria-current="page">{{ tx(props.title) }}</li>
        </ol>
      </nav>
      <div class="courses">
        <div class="plaque" :class="[tone ? `accent-${tone}` : '', slots.side ? 'with-side' : '']">
          <h1 id="page-title" class="title">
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
  background: var(--color-kh-fog);
  color: var(--color-kh-ink);
  padding-top: 16px;
}
.hero { padding-bottom: clamp(28px, 4vw, 52px); }
.trail ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  margin-bottom: 18px;
  font-size: 14px;
  color: var(--color-kh-muted);
}
.trail li { display: inline-flex; align-items: center; }
.trail li + li::before {
  content: '';
  width: 7px;
  height: 7px;
  border-block-start: 1.5px solid var(--color-kh-muted);
  border-inline-end: 1.5px solid var(--color-kh-muted);
  transform: rotate(45deg);
  margin-inline-end: 12px;
}
.trail li:dir(rtl)::before { transform: rotate(-45deg); }
.trail a { display: inline-flex; align-items: center; min-height: 32px; }
.trail a:hover { text-decoration: underline; }
.trail [aria-current] { color: var(--color-kh-primary); font-weight: 700; }
.courses {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  align-items: center;
}
.plaque, .side { min-width: 0; }
.side { display: grid; gap: 14px; }
@container flow (width >= 64rem) {
  .courses:has(.with-side) { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
}
.title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: clamp(1.875rem, 3.2vw, 2.625rem);
  font-weight: 800;
  line-height: 1.45;
  overflow-wrap: anywhere;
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
.sky--compact { padding-top: 10px; }
.sky--compact .hero { padding-bottom: 28px; }
.sky--compact .trail ol { margin-bottom: 9px; }
.sky--compact .title { font-size: clamp(1.625rem, 5.8cqi, 2.25rem); }
.sky--compact .lede { margin-top: 9px; font-size: 15.5px; line-height: 1.75; }
</style>
