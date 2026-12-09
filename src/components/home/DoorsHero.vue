<script setup lang="ts">
import { ArrowLeft, ArrowRight, HeartHandshake } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { HOME_PATH, DOMAINS, type Door } from '@/data/site'
import { khcfHero, khcfPier, khccHero, khccPier } from '@/data/home'
import QuickDonate from './QuickDonate.vue'
import DoctorSearch from './DoctorSearch.vue'
import StonePlate from '@/components/stone/StonePlate.vue'
import PhotoBlock from '@/components/stone/PhotoBlock.vue'
import CourseLine from '@/components/stone/CourseLine.vue'

/**
 * The first viewport of both homes: one sky, one set of stone courses, two facades.
 * KHCF always stands on the start side and KHCC on the end side; the door you are at takes
 * eight columns, the other stands beside it as a pier, one door away.
 */
const props = defineProps<{ current: Door }>()
const { t, tx, isAr } = useLocalized()
const { to } = useDoor()
const arrow = () => (isAr.value ? ArrowLeft : ArrowRight)

/* Amman's hills of cube houses, drawn once from a fixed seed: rooftops, water tanks and all. */
function skyline() {
  let seed = 1997
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const shapes: string[] = []
  let x = 0
  while (x < 1600) {
    const w = 22 + Math.round(rnd() * 34)
    const hill = 30 + 26 * Math.sin(x / 260) + 14 * Math.sin(x / 97)
    const h = Math.round(hill + rnd() * 30)
    shapes.push(`M${x} 140V${140 - h}h${w}V140Z`)
    if (rnd() > 0.55) shapes.push(`M${x + 5} ${140 - h}v-6h7v6Z`)
    x += w + (rnd() > 0.7 ? 3 : 0)
  }
  return shapes.join('')
}
const city = skyline()

</script>

<template>
  <section class="sky on-sky" :class="`at-${current}`" aria-labelledby="door-title">
    <svg class="city" viewBox="0 0 1600 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path :d="city" />
    </svg>

    <div class="container-page hero">
      <!-- ── KHCF: the Foundation ─────────────────────────────────────────── -->
      <div class="zone zone-khcf vt-door-khcf" :class="current === 'khcf' ? 'is-main' : 'is-pier'">
        <template v-if="current === 'khcf'">
          <div class="stone plaque">
            <h1 id="door-title" class="plaque-title">
              <span class="word font-display carved">{{ tx(khcfHero.word) }}</span>
              <span class="name font-display">{{ t('brand.khcf') }}</span>
            </h1>
            <p class="lede">{{ tx(khcfHero.lede) }}</p>
          </div>
          <div class="stone stone--alt mini-door">
            <p class="mini-name">{{ t('brand.khcc') }} <span class="engraved" dir="ltr">{{ DOMAINS.khcc }}</span></p>
            <DoctorSearch compact id-prefix="mini-doc" />
            <RouterLink :to="to(HOME_PATH.khcc)" class="door-link mini-link">
              {{ t('door.enter.khcc') }}
              <component :is="arrow()" :size="18" aria-hidden="true" />
            </RouterLink>
          </div>
          <QuickDonate class="c-wide" />
          <article class="stone stone--alt c-narrow side">
            <h2 class="text-[1.35rem] font-bold">{{ tx(khcfHero.cci.title) }}</h2>
            <p class="mt-2 text-[15px] leading-7 text-ink-700">{{ tx(khcfHero.cci.text) }}</p>
            <div class="mt-auto flex flex-col gap-2 pt-5">
              <RouterLink :to="to('cci')" class="btn btn-ink">{{ tx(khcfHero.cci.quote) }}</RouterLink>
              <RouterLink :to="to('cci/renew')" class="link inline-flex min-h-11 items-center gap-1.5 self-start">
                {{ tx(khcfHero.cci.renew) }}
                <component :is="arrow()" :size="16" aria-hidden="true" />
              </RouterLink>
            </div>
            <StonePlate :plate="khcfHero.cci.plate" />
          </article>
        </template>

        <article v-else class="stone pier" aria-labelledby="pier-khcf">
          <PhotoBlock photo="ammanCity" sizes="(width < 64rem) 100vw, 380px" position="center 60%" eager class="pier-photo" />
          <div class="pier-body">
            <h2 id="pier-khcf" class="font-display text-[1.45rem] font-bold leading-snug">{{ t('brand.khcf') }}</h2>
            <p class="engraved text-[13px] font-semibold" dir="ltr">{{ DOMAINS.khcf }}</p>
            <p class="mt-2 text-[15px] leading-7 text-ink-700">{{ tx(khcfPier.text) }}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <RouterLink :to="to('donate')" class="btn btn-sun flex-1">
                <HeartHandshake :size="18" aria-hidden="true" />{{ tx(khcfPier.donate) }}
              </RouterLink>
              <RouterLink :to="to('cci')" class="btn btn-line flex-1">{{ tx(khcfPier.cci) }}</RouterLink>
            </div>
            <RouterLink :to="to(HOME_PATH.khcf)" class="door-link">
              {{ t('door.enter.khcf') }}
              <component :is="arrow()" :size="18" aria-hidden="true" />
            </RouterLink>
            <StonePlate :plate="khcfPier.plate" />
          </div>
        </article>
      </div>

      <!-- ── KHCC: the Center ─────────────────────────────────────────────── -->
      <div class="zone zone-khcc vt-door-khcc" :class="current === 'khcc' ? 'is-main' : 'is-pier'">
        <template v-if="current === 'khcc'">
          <div class="stone plaque">
            <h1 id="door-title" class="plaque-title">
              <span class="word font-display carved">{{ tx(khccHero.word) }}</span>
              <span class="name font-display">{{ t('brand.khcc') }}</span>
            </h1>
            <p class="lede">{{ tx(khccHero.lede) }}</p>
          </div>
          <div class="stone stone--alt mini-door">
            <p class="mini-name">{{ t('brand.khcf') }} <span class="engraved" dir="ltr">{{ DOMAINS.khcf }}</span></p>
            <div class="flex gap-2">
              <RouterLink :to="to('donate')" class="btn btn-sun flex-1">
                <HeartHandshake :size="18" aria-hidden="true" />{{ tx(khcfPier.donate) }}
              </RouterLink>
              <RouterLink :to="to('cci')" class="btn btn-line flex-1">{{ tx(khcfPier.cci) }}</RouterLink>
            </div>
            <RouterLink :to="to(HOME_PATH.khcf)" class="door-link mini-link">
              {{ t('door.enter.khcf') }}
              <component :is="arrow()" :size="18" aria-hidden="true" />
            </RouterLink>
          </div>
          <article class="stone stone--sun c-wide side">
            <h2 class="text-[1.5rem] font-bold">{{ t('doctor.title') }}</h2>
            <DoctorSearch id-prefix="hero-doc" class="mt-4" />
            <StonePlate :plate="khccHero.doctorPlate" />
          </article>
          <article class="stone stone--alt c-narrow side">
            <h2 class="text-[1.35rem] font-bold">{{ tx(khccHero.portal.title) }}</h2>
            <p class="mt-2 text-[15px] leading-7 text-ink-700">{{ tx(khccHero.portal.text) }}</p>
            <RouterLink :to="to('khcc/patients/portal')" class="btn btn-line mt-auto self-start">
              {{ tx(khccHero.portal.cta) }}
            </RouterLink>
            <StonePlate :plate="khccHero.portal.plate" />
          </article>
        </template>

        <article v-else class="stone pier" aria-labelledby="pier-khcc">
          <PhotoBlock photo="khccTower" sizes="(width < 64rem) 100vw, 380px" position="center 35%" eager class="pier-photo" />
          <div class="pier-body">
            <h2 id="pier-khcc" class="font-display text-[1.45rem] font-bold leading-snug">{{ t('brand.khcc') }}</h2>
            <p class="engraved text-[13px] font-semibold" dir="ltr">{{ DOMAINS.khcc }}</p>
            <p class="mt-2 text-[15px] leading-7 text-ink-700">{{ tx(khccPier.text) }}</p>
            <DoctorSearch compact id-prefix="pier-doc" class="mt-4" />
            <RouterLink :to="to(HOME_PATH.khcc)" class="door-link">
              {{ t('door.enter.khcc') }}
              <component :is="arrow()" :size="18" aria-hidden="true" />
            </RouterLink>
            <StonePlate :plate="khccPier.plate" />
          </div>
        </article>
      </div>
    </div>

    <div class="container-page relative">
      <CourseLine :current="current" />
    </div>
  </section>
</template>

<style scoped>
.sky {
  position: relative;
  overflow: hidden;
  padding-top: clamp(20px, 3.2vw, 36px);
  background: linear-gradient(180deg, var(--color-brand-700) 0%, var(--color-brand-600) 62%);
}
.city {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  width: 100%;
  height: 120px;
  fill: rgb(3 44 66 / 0.32);
  pointer-events: none;
}

.hero {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
  padding-bottom: 26px;
}
.zone {
  display: grid;
  grid-template-columns: subgrid;
  grid-auto-rows: auto;
  align-content: start;
  gap: 10px;
}
.mini-door {
  display: none;
}
.at-khcf .zone-khcf {
  grid-column: 1 / span 8;
}
.at-khcf .zone-khcc {
  grid-column: 9 / span 4;
}
.at-khcc .zone-khcf {
  grid-column: 1 / span 4;
}
.at-khcc .zone-khcc {
  grid-column: 5 / span 8;
}
.plaque {
  grid-column: 1 / -1;
}
/* First course under the plaque; the joint never lines up with the pier's. */
.zone-khcf .c-wide {
  grid-column: 1 / span 5;
}
.zone-khcf .c-narrow {
  grid-column: 6 / span 3;
}
/* The Center mirrors the Foundation across the axis. */
.zone-khcc .c-wide {
  grid-column: 4 / span 5;
  grid-row: 2;
}
.zone-khcc .c-narrow {
  grid-column: 1 / span 3;
  grid-row: 2;
}
.is-pier {
  grid-auto-rows: 1fr;
}
.is-pier .pier {
  grid-column: 1 / -1;
}

/* ── The carved plaque ── */
.plaque {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  column-gap: clamp(20px, 3vw, 40px);
  padding: clamp(22px, 3vw, 36px) clamp(22px, 3vw, 40px);
  background-color: var(--color-stone-100);
}
.plaque-title {
  display: contents;
}
.word {
  grid-row: 1 / span 2;
  font-size: clamp(4.25rem, 9.5vw, 7.5rem);
  font-weight: 700;
  line-height: 1.05;
  padding-inline-end: clamp(20px, 3vw, 40px);
  border-inline-end: 1px solid var(--color-stone-400);
  box-shadow: 1px 0 0 rgb(255 252 244 / 0.9);
}
.word:dir(rtl) {
  box-shadow: -1px 0 0 rgb(255 252 244 / 0.9);
}
.word:dir(ltr) {
  letter-spacing: -0.02em;
}
.name {
  align-self: end;
  font-size: clamp(1.35rem, 2.1vw, 1.75rem);
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-ink-900);
}
.lede {
  align-self: start;
  margin-top: 10px;
  max-width: 54ch;
  font-size: 16.5px;
  line-height: 1.8;
  color: var(--color-ink-700);
}

/* ── Blocks of the first course ── */
.side {
  display: flex;
  flex-direction: column;
  padding: 26px 22px 14px;
}

/* ── The other door, standing as a pier ── */
.pier {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 10px;
}
.pier-photo {
  aspect-ratio: 4 / 3;
}
.pier-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 16px 12px 4px;
}
.door-link {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding: 18px 0 12px;
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--color-brand-700);
}
.door-link:hover {
  text-decoration: underline;
}

@media (width < 64rem) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }
  .zone {
    grid-column: 1 / -1 !important;
    grid-template-columns: repeat(8, minmax(0, 1fr));
  }
  .is-main {
    order: -1;
  }
  .zone-khcf .c-wide,
  .zone-khcc .c-wide {
    grid-column: 1 / span 5;
    grid-row: auto;
  }
  .zone-khcf .c-narrow,
  .zone-khcc .c-narrow {
    grid-column: 6 / span 3;
    grid-row: auto;
  }
  .pier {
    flex-direction: row;
    gap: 6px;
  }
  .pier-photo {
    flex: 0 0 38%;
    aspect-ratio: auto;
  }
}
@media (width < 44rem) {
  .lede {
    display: none;
  }
  .mini-door {
    display: grid;
    grid-column: 1 / -1;
    gap: 10px;
    padding: 16px 16px 6px;
  }
  .mini-name {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 10px;
    font-weight: 700;
    font-size: 1.05rem;
  }
  .mini-name .engraved {
    font-size: 13px;
    font-weight: 600;
  }
  .mini-link {
    padding: 6px 0 10px;
    font-size: 1rem;
  }
  .is-pier {
    display: none;
  }
  .zone .c-wide,
  .zone .c-narrow {
    grid-column: 1 / -1 !important;
  }
  .plaque {
    grid-template-columns: 1fr;
  }
  .word,
  .word:dir(rtl) {
    grid-row: auto;
    padding-inline-end: 0;
    border-inline-end: 0;
    box-shadow: none;
  }
  .name {
    margin-top: 4px;
  }
  .pier {
    flex-direction: column;
  }
  .pier-photo {
    flex: none;
    aspect-ratio: 16 / 9;
  }
}
</style>
