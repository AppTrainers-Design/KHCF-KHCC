<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowDown, ArrowLeft } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { about } from '@/data/khStories'
import { khTarget } from '@/data/khPages'
import silhouette from '@/assets/home/about-hospital-mask.svg'

/** Figma 51 · من نحن والاعتمادات (65:1535): who we are, the awards timeline, the glossary and governance. */
const { to } = useDoor()
const { tx } = useLocalized()
useTitle(() => tx(about.title))

const awards = about.awards
const active = ref(0)
const milestone = computed(() => awards.milestones[active.value])
const yearTabs = ref<HTMLButtonElement[]>([])

const path = (target: string) => to(khTarget(target) ?? '')

function jump(id: string) {
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  el?.focus({ preventScroll: true })
}

/** Arrow keys move along the years (tablist pattern); the reading direction decides which arrow is "next". */
function onKey(event: KeyboardEvent, index: number) {
  const rtl = document.documentElement.dir === 'rtl'
  const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, Home: -index, End: awards.milestones.length - 1 - index }[event.key]
  if (step === undefined) return
  event.preventDefault()
  const next = (index + step + awards.milestones.length) % awards.milestones.length
  active.value = next
  yearTabs.value[next]?.focus()
}
</script>

<template>
  <div class="kh kh-main-page about-page">
    <section class="kh-main-container intro" aria-labelledby="about-title">
      <div class="intro-copy">
        <h1 id="about-title" class="intro-title">{{ tx(about.title) }}</h1>
        <p class="intro-subtitle">{{ tx(about.subtitle) }}</p>
        <p class="intro-lede">{{ tx(about.lede) }}</p>
      </div>
      <div class="campus">
        <!-- JSON.stringify quotes the URL: Vite inlines small SVGs as data URIs full of single quotes. -->
        <div class="cutout" :style="{ '--silhouette': `url(${JSON.stringify(silhouette)})` }">
          <img :src="about.photo" :alt="tx(about.photoAlt)" width="532" height="392" />
        </div>
      </div>
      <ul class="intro-links">
        <li v-for="link in about.links" :key="link.to">
          <button v-if="link.to.startsWith('#')" type="button" class="row-link" @click="jump(link.to.slice(1))">
            <span>{{ tx(link.label) }}</span><ArrowDown :size="20" aria-hidden="true" />
          </button>
          <RouterLink v-else :to="path(link.to)" class="row-link">
            <span>{{ tx(link.label) }}</span><ArrowLeft class="kh-flip" :size="20" aria-hidden="true" />
          </RouterLink>
        </li>
      </ul>
    </section>

    <section id="awards" class="awards" aria-labelledby="awards-title" tabindex="-1">
      <div class="kh-main-container">
        <h2 id="awards-title" class="awards-title">{{ tx(awards.title) }}</h2>
        <p class="awards-lede">{{ tx(awards.lede) }}</p>

        <div class="timeline">
          <div class="years" role="tablist" :aria-label="tx(awards.title)">
            <button
              v-for="(item, index) in awards.milestones"
              :id="`award-tab-${item.year}`"
              :key="item.year"
              ref="yearTabs"
              type="button"
              role="tab"
              class="year"
              :class="{ on: index === active }"
              :aria-selected="index === active"
              :aria-controls="`award-panel`"
              :tabindex="index === active ? 0 : -1"
              @click="active = index"
              @keydown="onKey($event, index)"
            >
              <span class="year-label">{{ item.year }}</span>
              <span class="year-dot" aria-hidden="true" />
            </button>
          </div>

          <div id="award-panel" class="milestone" role="tabpanel" :aria-labelledby="`award-tab-${milestone.year}`">
            <img :key="milestone.year" class="milestone-photo" :src="milestone.photo" alt="" width="548" height="302" />
            <div class="milestone-copy">
              <p class="milestone-kicker"><span>{{ milestone.body }}</span><span aria-hidden="true">/</span><span>{{ milestone.year }}</span></p>
              <h3 class="milestone-title">{{ tx(milestone.title) }}</h3>
              <p class="milestone-text">{{ tx(milestone.text) }}</p>
              <a class="milestone-source" :href="milestone.url" target="_blank" rel="noopener noreferrer">
                {{ tx(awards.source) }} <ArrowLeft class="kh-flip" :size="16" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <h3 class="glossary-title">{{ tx(awards.glossaryTitle) }}</h3>
        <dl class="glossary">
          <div v-for="entry in awards.glossary" :key="entry.term" class="glossary-item">
            <dt>{{ entry.term }}</dt>
            <dd>{{ tx(entry.text) }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="kh-main-container governance" aria-labelledby="governance-title">
      <h2 id="governance-title" class="governance-title">{{ tx(about.governance.title) }}</h2>
      <ul class="governance-links">
        <li v-for="link in about.governance.links" :key="link.to">
          <RouterLink :to="path(link.to)" class="text-link">
            {{ tx(link.label) }} <ArrowLeft class="kh-flip" :size="20" aria-hidden="true" />
          </RouterLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  background: #fff;
}
/* Intro: on phones the title, then the campus, then the link rows; from 64rem the campus sits at the end. */
.intro {
  display: grid;
  gap: 16px;
  padding-block: 32px 24px;
}
.intro-title {
  font-size: var(--text-kh-section);
  line-height: var(--text-kh-section--line-height);
  font-weight: 800;
}
.intro-subtitle {
  margin-block-start: 4px;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-title);
  line-height: var(--text-kh-title--line-height);
  font-weight: 700;
}
.intro-lede {
  margin-block-start: 8px;
  color: var(--color-kh-body);
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 500;
}
.campus {
  justify-self: center;
  width: min(100%, 300px);
  aspect-ratio: 432 / 318.3158;
  filter: drop-shadow(0 10px 9px rgb(5 31 66 / 0.12));
}
.cutout {
  width: 100%;
  height: 100%;
  mask: var(--silhouette) no-repeat 0 0 / 100% 100%;
}
.cutout img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.intro-links {
  border-block-start: 1px solid var(--color-kh-line);
}
.intro-links li {
  border-block-end: 1px solid var(--color-kh-line);
}
.intro-links li:last-child {
  border-block-end: 0;
}
.row-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  min-height: 46px;
  color: var(--color-kh-ink);
  font-size: var(--text-kh-body);
  font-weight: 700;
  text-align: start;
}
.row-link svg {
  flex: none;
  color: var(--color-kh-primary);
}
.row-link:hover span {
  color: var(--color-kh-primary);
  text-decoration: underline;
}

/* Awards */
.awards {
  background: var(--color-kh-fog);
  padding-block: 32px;
  outline: none;
}
.awards-title {
  font-size: 1.5rem;
  line-height: 2.25rem;
  font-weight: 700;
}
.awards-lede {
  margin-block-start: 4px;
  color: var(--color-kh-body);
  font-size: var(--text-kh-body);
}
.timeline {
  margin-block-start: 16px;
  padding: 20px 16px 24px;
  border-radius: 24px;
  background: #102d53;
  color: #fff;
}
.years {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
/* the rail runs between the first and last dot */
.years::before {
  content: '';
  position: absolute;
  inset-inline: 12.5%;
  bottom: 8px;
  height: 1px;
  background: rgb(255 255 255 / 0.4);
}
.year {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 14px;
  color: #fff;
  font-weight: 700;
}
.year-label {
  display: grid;
  place-items: center;
  min-width: 68px;
  min-height: 40px;
  padding-inline: 12px;
  border-radius: 99px;
  font-size: var(--text-kh-body);
  transition: background-color 0.2s ease, color 0.2s ease;
}
.year:hover .year-label {
  background: rgb(255 255 255 / 0.12);
}
.year-dot {
  width: 10px;
  height: 10px;
  margin-block-end: 3px;
  border-radius: 50%;
  background: #e8eef6;
  transition: transform 0.2s ease, background-color 0.2s ease;
}
.year.on .year-label {
  background: #ffca44;
  color: var(--color-kh-ink);
}
.year.on .year-dot {
  background: #ffca44;
  transform: scale(1.6);
}
.year:focus-visible {
  outline: none;
}
.year:focus-visible .year-label {
  outline: 2px solid #ffca44;
  outline-offset: 3px;
}
.milestone {
  display: grid;
  gap: 20px;
  margin-block-start: 28px;
}
.milestone-photo {
  width: 100%;
  aspect-ratio: 548 / 302;
  border-radius: 16px;
  object-fit: cover;
  animation: milestone-in 0.35s ease both;
}
@keyframes milestone-in {
  from { opacity: 0; }
}
.milestone-kicker {
  display: flex;
  gap: 10px;
  color: #ffca44;
  font-size: var(--text-kh-body);
  font-weight: 700;
}
.milestone-title {
  margin-block-start: 10px;
  font-size: 1.375rem;
  line-height: 2.125rem;
  font-weight: 700;
}
.milestone-text {
  margin-block-start: 10px;
  color: rgb(255 255 255 / 0.9);
  font-size: var(--text-kh-body);
  line-height: 1.75rem;
}
.milestone-source {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-block-start: 16px;
  color: #fff;
  font-size: var(--text-kh-small);
  font-weight: 700;
}
.milestone-source:hover {
  text-decoration: underline;
}
.glossary-title {
  margin-block-start: 28px;
  font-size: var(--text-kh-emphasis);
  font-weight: 700;
}
.glossary {
  margin-block-start: 12px;
}
.glossary-item {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding-block: 10px;
  border-block-end: 1px solid var(--color-kh-line);
}
.glossary-item:last-child {
  border-block-end: 0;
}
.glossary dt {
  flex: none;
  min-width: 72px;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-small);
  font-weight: 800;
}
.glossary dd {
  color: var(--color-kh-body);
  font-size: var(--text-kh-small);
}

/* Governance */
.governance {
  display: grid;
  gap: 16px;
  padding-block: 32px;
}
.governance-title {
  font-size: 1.375rem;
  font-weight: 700;
}
.governance-links {
  display: grid;
  gap: 12px;
}
.text-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-emphasis);
  font-weight: 700;
}
.text-link:hover {
  text-decoration: underline;
}

@media (width >= 48rem) {
  .intro {
    padding-block: 48px 32px;
  }
  .intro-title {
    font-size: var(--text-kh-page-heading);
    line-height: var(--text-kh-page-heading--line-height);
  }
  .intro-subtitle {
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
  .intro-lede {
    font-size: var(--text-kh-intro);
    line-height: var(--text-kh-intro--line-height);
  }
  .campus {
    width: min(100%, 432px);
  }
  .awards {
    padding-block: 48px 40px;
  }
  .awards-title {
    font-size: var(--text-kh-section);
    line-height: var(--text-kh-section--line-height);
  }
  .timeline {
    padding: 32px 40px 32px;
  }
  .milestone-title {
    font-size: var(--text-kh-section);
    line-height: var(--text-kh-section--line-height);
  }
  .milestone-text {
    font-size: var(--text-kh-lead);
    line-height: 2rem;
  }
  .glossary {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
  .glossary-item {
    display: grid;
    gap: 4px;
    padding: 0;
    border: 0;
  }
  /* the links start at the page's centre line, as in the design */
  .governance {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 24px;
    padding-block: 36px;
  }
  .governance-links {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 60px;
  }
}

@media (width >= 64rem) {
  .intro {
    grid-template-columns: minmax(0, 1fr) minmax(0, 486px);
    grid-template-areas: 'copy campus' 'links campus';
    align-items: start;
    column-gap: 82px;
    row-gap: 18px;
    padding-block: 32px 36px;
  }
  .intro-copy {
    grid-area: copy;
    padding-block-start: 32px;
  }
  .campus {
    grid-area: campus;
    width: 100%;
    max-width: 486px;
  }
  .intro-links {
    grid-area: links;
  }
  .row-link {
    min-height: 47px;
  }
  .timeline {
    padding: 30px 40px 32px;
  }
  .year-label {
    min-width: 108px;
    min-height: 46px;
    font-size: var(--text-kh-title);
  }
  .milestone {
    grid-template-columns: minmax(0, 1fr) minmax(0, 548px);
    align-items: center;
    gap: 72px;
    margin-block-start: 36px;
  }
  .milestone-photo {
    grid-column: 2;
    grid-row: 1;
  }
  .milestone-copy {
    grid-column: 1;
    grid-row: 1;
  }
}
</style>
