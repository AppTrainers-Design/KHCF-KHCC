<script setup lang="ts">
import { computed, ref } from 'vue'
import { FlaskConical } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { lab, portalPath } from '@/data/khPortal'

/** Figma 107 · نتائج المختبر (138:9645): three readings, the haemoglobin curve and the latest panel. */
const { to } = useDoor()
const { tx, l } = useLocalized()
useTitle(() => tx(lab.title))
const tab = ref(0)
/** the highlight follows the visitor's choice, not the initial view */
const touched = ref(false)

/* chart geometry: a 600×220 plot, 12.0–13.6 g/dL */
const W = 600
const H = 220
const MIN = 12.0
const MAX = 13.6
const x = (i: number) => 16 + (i * (W - 32)) / (lab.series.length - 1)
const y = (v: number) => 10 + ((MAX - v) / (MAX - MIN)) * (H - 20)
const line = computed(() => lab.series.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join(''))
const area = computed(() => `${line.value}L${x(lab.series.length - 1)},${H}L${x(0)},${H}Z`)

/* sparkline for each reading card */
function spark(values: number[]) {
  const lo = Math.min(...values)
  const hi = Math.max(...values)
  const pts = values.map((v, i) => [4 + (i * 112) / (values.length - 1), 30 - ((v - lo) / (hi - lo || 1)) * 22])
  const path = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px},${py}`).join('')
  return { path, area: `${path}L116,36L4,36Z`, pts }
}
</script>

<template>
  <div>
    <div class="pt-head">
      <div>
        <h1 class="pt-title"><FlaskConical :size="26" aria-hidden="true" />{{ tx(lab.title) }}</h1>
        <p class="pt-lede pt-pre">{{ tx(lab.lede) }}</p>
      </div>
    </div>

    <div class="lab-grid">
      <div class="lab-main">
        <div class="pt-tabs" role="group" :aria-label="l('إبراز النتائج', 'Highlight results')">
          <button v-for="(label, i) in lab.tabs" :key="label.ar" type="button" class="pt-tab" :aria-pressed="tab === i" @click="tab = i; touched = true">{{ tx(label) }}</button>
        </div>

        <div id="lab-panel">
          <ul class="cards">
            <li v-for="(card, i) in lab.cards" :key="card.value" class="pt-card reading" :class="{ lit: touched && (tab === 1 || i === 1) }">
              <span class="reading-label">{{ tx(card.label) }}</span>
              <strong class="reading-value" dir="ltr">{{ card.value }}</strong>
              <svg class="spark" viewBox="0 0 120 36" aria-hidden="true">
                <path :d="spark(card.spark).area" fill="#e0efff" />
                <path :d="spark(card.spark).path" fill="none" stroke="#1268dc" stroke-width="1.6" />
                <circle v-for="(p, i) in spark(card.spark).pts" :key="i" :cx="p[0]" :cy="p[1]" r="2.4" fill="#fff" stroke="#1268dc" stroke-width="1.2" />
              </svg>
            </li>
          </ul>

          <section class="pt-card chart" :class="{ lit: touched && tab === 0 }" aria-labelledby="lab-chart">
            <h2 id="lab-chart" class="pt-card-title">{{ tx(lab.chartTitle) }}</h2>
            <p class="chart-value" dir="ltr">{{ lab.chartValue }}</p>
            <div class="chart-body">
              <svg class="chart-svg" :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="none" role="img"
                :aria-label="l('الهيموغلوبين من 7 إلى 12 كانون الأول: ', 'Haemoglobin, 7 to 12 December: ') + lab.series.join('، ')">
                <defs>
                  <linearGradient id="lab-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stop-color="#1268dc" stop-opacity="0.22" />
                    <stop offset="1" stop-color="#1268dc" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <line v-for="tick in lab.ticks" :key="tick" x1="0" :x2="W" :y1="y(tick)" :y2="y(tick)" stroke="#e4eaf3" />
                <path :d="area" fill="url(#lab-fill)" />
                <path :d="line" fill="none" stroke="#1268dc" stroke-width="2.4" vector-effect="non-scaling-stroke" />
              </svg>
              <ul class="chart-dots" aria-hidden="true">
                <li v-for="(v, i) in lab.series" :key="i" :style="{ left: `${(x(i) / W) * 100}%`, top: `${(y(v) / H) * 100}%` }" />
              </ul>
              <ul class="chart-ticks" aria-hidden="true">
                <li v-for="tick in lab.ticks" :key="tick" :style="{ top: `${(y(tick) / H) * 100}%` }">{{ tick.toFixed(1) }}</li>
              </ul>
            </div>
            <ul class="chart-days" aria-hidden="true">
              <li v-for="(d, i) in lab.days" :key="d" :style="{ left: `${(x(i) / W) * 100}%` }">{{ d }}</li>
            </ul>
            <p class="chart-range">{{ tx(lab.range) }}</p>
          </section>
        </div>
      </div>

      <aside class="pt-card latest" aria-labelledby="lab-latest">
        <h2 id="lab-latest" class="pt-card-title">{{ tx(lab.latest) }}</h2>
        <p class="latest-panel pt-pre">{{ tx(lab.panel) }}</p>
        <p class="latest-sample pt-pre">{{ tx(lab.sample) }}</p>
        <ul class="latest-rows">
          <li v-for="row in lab.rows" :key="row.ar" class="pt-pre">{{ tx(row) }}</li>
        </ul>
        <p class="latest-note">{{ tx(lab.note) }}</p>
        <RouterLink :to="to(portalPath('reports'))" class="pt-btn pt-btn--solid">{{ tx(lab.all) }}</RouterLink>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.lab-grid {
  display: grid;
  gap: 20px;
  align-items: start;
}
.lab-main {
  display: grid;
  gap: 16px;
}
#lab-panel {
  display: grid;
  gap: 16px;
}
.cards {
  display: grid;
  gap: 12px;
}
.lit {
  border-color: #9ec9ff;
  box-shadow: 0 0 0 2px rgb(18 104 220 / 0.12), 0 4px 14px rgb(16 41 70 / 0.05);
}
.reading {
  display: grid;
  gap: 8px;
  padding: 18px 20px;
}
.reading-label {
  font-size: 0.9375rem;
  font-weight: 700;
}
.reading-value {
  justify-self: start;
  font-size: 1.25rem;
}
.spark {
  width: 100%;
  height: 40px;
}
.chart-value {
  margin-block-start: 6px;
  color: var(--color-kh-primary);
  font-size: 1.125rem;
  font-weight: 700;
  text-align: end;
}
.chart-body {
  position: relative;
  height: 220px;
  margin-block-start: 14px;
  margin-inline-start: 44px;
}
.chart-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}
/* the plot reads left to right in both languages (days increase rightward) */
.chart-body,
.chart-days {
  direction: ltr;
}
.chart-dots li {
  position: absolute;
  width: 11px;
  height: 11px;
  border: 2px solid #1268dc;
  border-radius: 50%;
  background: #fff;
  transform: translate(-50%, -50%);
}
.chart-ticks li {
  position: absolute;
  right: calc(100% + 10px);
  color: var(--color-kh-muted);
  font-size: 0.75rem;
  transform: translateY(-50%);
}
.chart-days {
  position: relative;
  height: 22px;
  margin-block-start: 10px;
  margin-inline-start: 44px;
}
.chart-days li {
  position: absolute;
  color: var(--color-kh-muted);
  font-size: 0.8125rem;
  transform: translateX(-50%);
}
.chart-range {
  margin-block-start: 10px;
  font-size: 0.8125rem;
  font-weight: 700;
}
.latest {
  display: grid;
  gap: 12px;
}
.latest-panel {
  font-weight: 700;
}
.latest-sample {
  color: var(--color-kh-body);
  font-size: 0.875rem;
  font-weight: 700;
}
.latest-rows {
  display: grid;
  gap: 10px;
}
.latest-rows li {
  padding: 12px 16px;
  border-radius: 10px;
  background: var(--color-kh-fog);
  font-size: 0.875rem;
  font-weight: 700;
}
.latest-note {
  color: var(--color-kh-body);
  font-size: 0.875rem;
}

@media (width >= 48rem) {
  .cards {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (width >= 64rem) {
  .lab-grid {
    grid-template-columns: minmax(0, 1fr) 300px;
  }
  .latest {
    order: 2;
  }
}
/* 390 frame: the readings run in the opposite order, each with its sparkline beside the value, and the summary drops its rows */
@media (width < 48rem) {
  .cards {
    display: flex;
    flex-direction: column-reverse;
  }
  .reading {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
  }
  .reading-label,
  .reading-value {
    grid-column: 1;
  }
  .spark {
    grid-column: 2;
    grid-row: 1 / span 2;
    width: 84px;
  }
}
@media (width < 64rem) {
  .latest > .pt-card-title,
  .latest-rows {
    display: none;
  }
}
</style>
