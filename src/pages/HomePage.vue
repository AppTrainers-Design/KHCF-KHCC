<script setup lang="ts">
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import {
  campaigns,
  campaignsPlaque,
  cciAction,
  cciPlaque,
  cciSteps,
  involved,
  involvedPlaque,
  khcfHero,
  news,
  newsPlaque,
} from '@/data/home'
import DoorsHero from '@/components/home/DoorsHero.vue'
import SectionPlaque from '@/components/stone/SectionPlaque.vue'
import CourseBlock from '@/components/stone/CourseBlock.vue'
import PhotoBlock from '@/components/stone/PhotoBlock.vue'
import StonePlate from '@/components/stone/StonePlate.vue'

/** khcf.jo: the Foundation's door. Courses below the facade: campaigns, CCI, getting involved, news. */
const { tx, num, date, isAr } = useLocalized()
const { to } = useDoor()
const arrow = () => (isAr.value ? ArrowLeft : ArrowRight)
const [volunteer, siwar, fundraise, corporate] = involved
</script>

<template>
  <DoorsHero current="khcf" />

  <!-- Campaigns -->
  <section class="container-page course-section" aria-labelledby="sec-campaigns">
    <div class="courses">
      <SectionPlaque :plaque="campaignsPlaque" heading-id="sec-campaigns" class="col-span-12 lg:col-span-5" />
      <CourseBlock :block="campaigns[0]" class="col-span-12 sm:col-span-6 lg:col-span-7" />
      <CourseBlock :block="campaigns[1]" alt class="col-span-12 sm:col-span-6 lg:col-span-7" />
      <CourseBlock :block="campaigns[2]" class="col-span-12 lg:col-span-5" />
    </div>
  </section>

  <!-- CCI -->
  <section class="container-page course-section" aria-labelledby="sec-cci">
    <div class="courses">
      <SectionPlaque :plaque="cciPlaque" heading-id="sec-cci" class="col-span-12 lg:col-span-7" />
      <article class="stone stone--alt col-span-12 lg:col-span-5 action">
        <h3 class="text-[1.35rem] font-bold">{{ tx(cciAction.title) }}</h3>
        <p class="mt-2 text-[15.5px] leading-7 text-ink-700">{{ tx(cciAction.text) }}</p>
        <div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <RouterLink :to="to('cci')" class="btn btn-ink">{{ tx(khcfHero.cci.quote) }}</RouterLink>
          <RouterLink :to="to('cci/renew')" class="link inline-flex min-h-11 items-center">{{ tx(khcfHero.cci.renew) }}</RouterLink>
          <RouterLink :to="to('get-involved/corporate')" class="link inline-flex min-h-11 items-center">{{ tx(cciAction.corporate) }}</RouterLink>
        </div>
        <StonePlate :plate="cciAction.plate" />
      </article>
      <ol class="stone col-span-12 lintel">
        <li v-for="(step, i) in cciSteps" :key="i" class="step">
          <span class="numeral font-display carved" aria-hidden="true">{{ num(i + 1) }}</span>
          <div>
            <h3 class="text-[1.2rem] font-bold">{{ tx(step.title) }}</h3>
            <p class="mt-1.5 text-[15px] leading-7 text-ink-700">{{ tx(step.text) }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <!-- Get involved -->
  <section class="container-page course-section" aria-labelledby="sec-involved">
    <div class="courses">
      <PhotoBlock photo="ammanHills" sizes="(width < 64rem) 100vw, 720px" class="col-span-12 lg:col-span-7 photo" />
      <SectionPlaque :plaque="involvedPlaque" heading-id="sec-involved" class="col-span-12 lg:col-span-5">
        <RouterLink :to="to(corporate.path)" class="corp">
          <span>
            <strong class="block text-[1.1rem]">{{ tx(corporate.title) }}</strong>
            <span class="text-[14.5px] text-ink-700">{{ tx(corporate.text) }}</span>
          </span>
          <component :is="arrow()" :size="20" aria-hidden="true" class="shrink-0" />
        </RouterLink>
      </SectionPlaque>
      <CourseBlock :block="volunteer" class="col-span-12 sm:col-span-6 lg:col-span-4" />
      <CourseBlock :block="siwar" alt class="col-span-12 sm:col-span-6 lg:col-span-5" />
      <CourseBlock :block="fundraise" class="col-span-12 lg:col-span-3" />
    </div>
  </section>

  <!-- News -->
  <section class="container-page course-section" aria-labelledby="sec-news">
    <div class="courses">
      <SectionPlaque :plaque="newsPlaque" heading-id="sec-news" class="col-span-12 lg:col-span-4" />
      <ul class="stone col-span-12 lg:col-span-8 news">
        <li v-for="item in news" :key="item.id">
          <RouterLink :to="to(item.path)" class="news-row">
            <span class="title">{{ tx(item.title) }}</span>
            <span class="engraved meta">
              <time :datetime="item.date" class="tabular-nums">{{ date(item.date, { day: 'numeric', month: 'long', year: 'numeric' }) }}</time>
              <span aria-hidden="true">·</span>
              <span>{{ tx(item.kind) }}</span>
            </span>
            <component :is="arrow()" :size="20" aria-hidden="true" class="go" />
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.course-section {
  margin-top: clamp(48px, 7vw, 88px);
}
.courses {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
}
.action {
  display: flex;
  flex-direction: column;
  padding: 28px 26px 14px;
}

/* One long lintel carrying the three steps, numerals cut into it. */
.lintel {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 8px;
}
.step {
  display: flex;
  gap: 18px;
  padding: 22px 20px;
}
.step + .step {
  border-inline-start: 1px solid var(--color-stone-400);
  box-shadow: inset 1px 0 0 rgb(255 252 244 / 0.8);
}
.step + .step:dir(rtl) {
  box-shadow: inset -1px 0 0 rgb(255 252 244 / 0.8);
}
.numeral {
  font-size: 3.4rem;
  font-weight: 700;
  line-height: 0.95;
}

.photo {
  min-height: 320px;
}
.corp {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px solid var(--color-stone-400);
  color: var(--color-ink-900);
}
.corp:hover strong {
  color: var(--color-brand-700);
  text-decoration: underline;
}

.news {
  padding: 6px 26px;
}
.news li + li {
  border-top: 1px solid var(--color-stone-400);
  box-shadow: inset 0 1px 0 rgb(255 252 244 / 0.8);
}
.news-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px 16px;
  padding: 20px 0;
}
.meta {
  grid-row: 2;
  display: flex;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
}
.title {
  grid-row: 1;
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.45;
  color: var(--color-ink-900);
}
.go {
  grid-row: 1 / span 2;
  grid-column: 2;
  align-self: center;
  color: var(--color-brand-700);
}
.news-row:hover .title {
  color: var(--color-brand-700);
  text-decoration: underline;
  text-underline-offset: 0.3em;
}

@media (width < 48rem) {
  .lintel {
    grid-template-columns: minmax(0, 1fr);
  }
  .step + .step,
  .step + .step:dir(rtl) {
    border-inline-start: 0;
    border-top: 1px solid var(--color-stone-400);
    box-shadow: inset 0 1px 0 rgb(255 252 244 / 0.8);
  }
  .photo {
    min-height: 0;
    aspect-ratio: 16 / 9;
  }
  .news {
    padding: 4px 20px;
  }
}
</style>
