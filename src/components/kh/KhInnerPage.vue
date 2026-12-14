<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { ChevronLeft, ExternalLink, Heart } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { khTarget, type Act, type KhPage, type T } from '@/data/khPages'
import { KH_PHOTOS } from '@/data/khPhotos'
import KhIcon from './KhIcon.vue'

/**
 * Figma "Template / Inner page": breadcrumbs, the page title band, then one body — Main / list (rows
 * beside a support card), Main / form (the same with filled-in detail rows), Main / grid (three cards
 * and a next-step bar) or Main / state (one centred card on the fog band, with no title band).
 */
const props = defineProps<{ page: KhPage }>()
const { l } = useLocalized()
const { to } = useDoor()

const tt = (v: T) => l(v[0], v[1])
const href = (a: { to?: string }) => {
  const path = khTarget(a.to)
  return path === undefined ? undefined : to(path)
}
const home = computed(() => to(''))
const crumbs = computed<Act[]>(() => [...props.page.crumbs, { t: props.page.title }])
const list = computed(() => (props.page.kind === 'list' || props.page.kind === 'form' ? props.page : undefined))
const grid = computed(() => (props.page.kind === 'grid' ? props.page : undefined))
const state = computed(() => (props.page.kind === 'state' ? props.page : undefined))
const toneOf = (tone: string) => `tone-${tone}`

useTitle(() => tt(props.page.title))
watchEffect(() => document.querySelector('meta[name="description"]')?.setAttribute('content', tt(props.page.lede)))
</script>

<template>
  <div class="kh kh-inner" :class="{ 'is-state': state }">
    <nav class="kh-page crumbs" :aria-label="l('مسار التنقّل', 'Breadcrumb')">
      <ol>
        <li>
          <RouterLink :to="home">{{ l('الرئيسية', 'Home') }}</RouterLink>
        </li>
        <li v-for="(c, i) in crumbs" :key="i">
          <ChevronLeft :size="16" :stroke-width="2" class="kh-flip sep" aria-hidden="true" />
          <RouterLink v-if="i < crumbs.length - 1 && href(c)" :to="href(c)!">{{ tt(c.t) }}</RouterLink>
          <span v-else aria-current="page">{{ tt(c.t) }}</span>
        </li>
      </ol>
    </nav>

    <!-- Page title -->
    <header v-if="!state" class="band">
      <div class="kh-page band-inner">
        <span class="band-icon"><KhIcon :name="page.icon" :size="28" /></span>
        <div class="band-copy">
          <h1 class="band-title">{{ tt(page.title) }}</h1>
          <p class="band-lede">{{ tt(page.lede) }}</p>
        </div>
      </div>
    </header>

    <!-- Main / list and Main / form -->
    <section v-if="list" class="main main--list" :class="{ form: list.kind === 'form' }">
      <div class="primary">
        <h2 class="primary-title">{{ tt(list.heading) }}</h2>
        <ul class="rows">
          <li v-for="(r, i) in list.rows" :key="i">
            <component
              :is="r.k === 'link' && href(r) ? 'RouterLink' : 'div'"
              :to="r.k === 'link' ? href(r) : undefined"
              class="row"
              :class="[r.k, { filled: list.kind === 'form' && r.k === 'detail' }]"
            >
              <span class="row-icon" :class="toneOf(r.tone)"><KhIcon :name="r.i" /></span>
              <span class="row-copy">
                <span class="row-title">{{ tt(r.t) }}</span>
                <span class="row-text"><bdi>{{ tt(r.x) }}</bdi></span>
              </span>
              <ChevronLeft v-if="r.k === 'link'" :size="22" :stroke-width="1.8" class="kh-flip row-go" aria-hidden="true" />
            </component>
          </li>
        </ul>
        <div class="acts">
          <RouterLink :to="href(page.acts[1]) ?? home" class="kh-btn big" :class="page.acts[1].donate ? 'kh-btn--donate' : 'kh-btn--primary'">
            {{ tt(page.acts[1].t) }}
            <Heart v-if="page.acts[1].donate" :size="20" :stroke-width="2" aria-hidden="true" />
          </RouterLink>
          <RouterLink :to="href(page.acts[0]) ?? home" class="text-link">{{ tt(page.acts[0].t) }}</RouterLink>
        </div>
        <div v-if="list.directory" class="directory">
          <p class="dir-phones">
            <template v-for="(p, i) in list.directory.phones" :key="p.value">
              <span v-if="i" class="dot" aria-hidden="true">•</span>
              <span>{{ tt(p.label) }} <a :href="`tel:${p.value.replace(/\s/g, '')}`" dir="ltr">{{ p.value }}</a></span>
            </template>
          </p>
          <p class="dir-mails">
            <template v-for="(m, i) in list.directory.emails" :key="m">
              <span v-if="i" class="dot" aria-hidden="true">•</span>
              <a :href="`mailto:${m}`">{{ m }}</a>
            </template>
          </p>
          <RouterLink :to="to('khcc/patients/visitors')" class="text-link dir-more">
            {{ l('دليل التواصل الرسمي', 'Official contact directory') }}
            <ExternalLink :size="16" :stroke-width="2" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>

      <aside class="support">
        <img :src="KH_PHOTOS[list.support.photo]" alt="" class="support-photo" loading="lazy" />
        <h2 class="support-title">{{ tt(list.support.t) }}</h2>
        <p class="support-text">{{ tt(list.support.x) }}</p>
        <RouterLink v-if="href(list.support.link)" :to="href(list.support.link)!" class="text-link">{{ tt(list.support.link.t) }}</RouterLink>
      </aside>
    </section>

    <!-- Main / grid -->
    <section v-else-if="grid" class="main main--grid">
      <ul class="cards">
        <li v-for="(c, i) in grid.cards" :key="i">
          <RouterLink :to="href(c) ?? home" class="card">
            <img :src="KH_PHOTOS[c.photo]" alt="" class="card-photo" loading="lazy" />
            <span class="card-body">
              <span class="card-title">{{ tt(c.t) }}</span>
              <span class="card-text">{{ tt(c.x) }}</span>
              <span class="card-more">
                {{ tt(grid.more) }}
                <ChevronLeft :size="22" :stroke-width="1.8" class="kh-flip" aria-hidden="true" />
              </span>
            </span>
          </RouterLink>
        </li>
      </ul>
      <div class="next">
        <p class="next-text">{{ tt(grid.next) }}</p>
        <div class="acts">
          <RouterLink :to="href(page.acts[1]) ?? home" class="kh-btn big" :class="page.acts[1].donate ? 'kh-btn--donate' : 'kh-btn--primary'">
            {{ tt(page.acts[1].t) }}
            <Heart v-if="page.acts[1].donate" :size="20" :stroke-width="2" aria-hidden="true" />
          </RouterLink>
          <RouterLink :to="href(page.acts[0]) ?? home" class="text-link">{{ tt(page.acts[0].t) }}</RouterLink>
        </div>
      </div>
    </section>

    <!-- Main / state -->
    <section v-else-if="state" class="main main--state">
      <div class="state">
        <span class="row-icon" :class="toneOf(state.tone)"><KhIcon :name="page.icon" /></span>
        <h1 class="state-title">{{ tt(page.title) }}</h1>
        <p class="state-lede">{{ tt(page.lede) }}</p>
        <ul class="rows state-rows">
          <li v-for="(r, i) in state.rows" :key="i">
            <component :is="r.k === 'link' && href(r) ? 'RouterLink' : 'div'" :to="r.k === 'link' ? href(r) : undefined" class="row" :class="r.k">
              <span class="row-icon" :class="toneOf(r.tone)"><KhIcon :name="r.i" /></span>
              <span class="row-copy">
                <span class="row-title">{{ tt(r.t) }}</span>
                <span class="row-text"><bdi>{{ tt(r.x) }}</bdi></span>
              </span>
              <ChevronLeft v-if="r.k === 'link'" :size="22" :stroke-width="1.8" class="kh-flip row-go" aria-hidden="true" />
            </component>
          </li>
        </ul>
        <p v-if="state.note" class="state-note">{{ tt(state.note) }}</p>
        <div class="acts state-acts">
          <RouterLink :to="href(page.acts[1]) ?? home" class="kh-btn kh-btn--primary big">{{ tt(page.acts[1].t) }}</RouterLink>
          <RouterLink :to="href(page.acts[0]) ?? home" class="text-link">{{ tt(page.acts[0].t) }}</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.kh-inner {
  background: #fff;
}
.kh-inner a {
  text-decoration: none;
}

/* Breadcrumbs: KH / Small action on white, chevrons between. */
.crumbs ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  padding-block: 10px;
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
  color: var(--color-kh-primary);
}
.crumbs li {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.crumbs a:hover,
.dir-mails a:hover {
  text-decoration: underline;
}
.sep {
  flex: none;
}

/* Page title band */
.band {
  background: var(--color-kh-fog);
}
.band-inner {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-block: 20px;
}
.band-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 99px;
  background: #fff;
  color: var(--color-kh-primary);
}
.band-title {
  font-size: var(--text-kh-heading-small);
  line-height: var(--text-kh-heading-small--line-height);
  font-weight: 700;
  color: var(--color-kh-ink);
}
.band-lede {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  color: var(--color-kh-body);
}

/* Main: 48px 68px on the 1440 artboard. */
.main {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 28px 16px 40px;
}
.main--list {
  display: grid;
  gap: 28px;
}

.primary {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}
.primary-title {
  font-size: var(--text-kh-heading-compact);
  line-height: var(--text-kh-heading-compact--line-height);
  font-weight: 700;
  color: var(--color-kh-ink);
}
.rows {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border: 1px solid var(--color-kh-line);
  border-radius: 14px;
  background: #fff;
  text-align: start;
}
.row.filled {
  border-color: transparent;
  background: var(--color-kh-fog);
}
a.row {
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}
a.row:hover {
  border-color: var(--color-kh-primary);
  box-shadow: var(--shadow-kh-lift);
}
.row-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 99px;
  color: var(--color-kh-primary);
}
.tone-sky {
  background: var(--color-kh-sky);
}
.tone-mint {
  background: var(--color-kh-mint);
}
.tone-lilac {
  background: var(--color-kh-lilac);
}
.tone-peach {
  background: var(--color-kh-peach);
}
.row-copy {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.row-title {
  font-size: var(--text-kh-title);
  line-height: var(--text-kh-title--line-height);
  font-weight: 700;
  color: var(--color-kh-ink);
}
.row-text {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  color: var(--color-kh-body);
  overflow-wrap: anywhere;
}
/* Main / form: a muted label over the filled-in value. */
.row.filled .row-title {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  color: var(--color-kh-muted);
}
.row.filled .row-text {
  font-size: var(--text-kh-title);
  line-height: var(--text-kh-title--line-height);
  font-weight: 700;
  color: var(--color-kh-ink);
}
.row-go {
  flex: none;
  color: var(--color-kh-primary);
}

.acts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
  padding-block: 6px;
}
.big {
  min-height: 52px;
  padding-inline: 32px;
  font-size: var(--text-kh-title);
  line-height: var(--text-kh-title--line-height);
}
.text-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-size: var(--text-kh-action);
  line-height: var(--text-kh-action--line-height);
  font-weight: 700;
  color: var(--color-kh-primary);
}
.text-link:hover {
  text-decoration: underline;
}

.directory {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 20px 8px;
  border-radius: 16px;
  background: var(--color-kh-fog);
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
}
.dir-phones,
.dir-mails {
  display: flex;
  flex-direction: column;
  gap: 4px 16px;
}
@media (width >= 48rem) {
  .dir-phones,
  .dir-mails {
    flex-direction: row;
    flex-wrap: wrap;
  }
}
.dir-phones {
  font-weight: 700;
  color: var(--color-kh-ink);
}
.dir-mails a {
  color: var(--color-kh-primary);
}
.dot {
  display: none;
  color: var(--color-kh-ink);
}
.dir-more {
  min-height: 32px;
}

/* Support card */
.support {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: start;
  gap: 12px;
  padding: 20px;
  border-radius: 20px;
  background: var(--color-kh-fog);
}
.support-photo {
  width: 100%;
  aspect-ratio: 400 / 218;
  object-fit: cover;
  border-radius: 16px;
}
.support-title {
  font-size: var(--text-kh-heading-compact);
  line-height: var(--text-kh-heading-compact--line-height);
  font-weight: 700;
  color: var(--color-kh-ink);
}
.support-text {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  color: var(--color-kh-body);
}
.support .text-link {
  min-height: 26px;
}

/* Main / grid */
.main--grid {
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.cards {
  display: grid;
  gap: 20px;
}
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--color-kh-line);
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 5px 22px rgb(13 46 89 / 0.08);
  transition: box-shadow 0.15s;
}
.card:hover {
  box-shadow: 0 8px 28px rgb(13 46 89 / 0.16);
}
.card-photo {
  width: 100%;
  height: 195px;
  object-fit: cover;
}
.card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  padding: 20px 24px;
}
.card-title {
  font-size: var(--text-kh-heading-compact);
  line-height: var(--text-kh-heading-compact--line-height);
  font-weight: 700;
  color: var(--color-kh-ink);
}
.card-text {
  flex: 1;
  min-height: 64px;
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  color: var(--color-kh-body);
}
.card-more {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: var(--text-kh-action);
  line-height: var(--text-kh-action--line-height);
  font-weight: 700;
  color: var(--color-kh-primary);
}
.next {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 18px 20px;
  border-radius: 16px;
  background: var(--color-kh-fog);
}
.next-text {
  font-size: var(--text-kh-title);
  line-height: var(--text-kh-title--line-height);
  font-weight: 700;
  color: var(--color-kh-body);
}

/* Main / state: one card centred on the fog band. */
.main--state {
  max-width: none;
  background: var(--color-kh-fog);
}
.state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 836px;
  margin-inline: auto;
  padding: 28px 20px;
  border: 1px solid var(--color-kh-line);
  border-radius: 24px;
  background: #fff;
  box-shadow: 0 5px 11px rgb(13 46 89 / 0.08);
  text-align: center;
}
.state-title {
  font-size: var(--text-kh-heading-small);
  line-height: var(--text-kh-heading-small--line-height);
  font-weight: 700;
  color: var(--color-kh-ink);
}
.state-lede {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  color: var(--color-kh-body);
}
.state-rows {
  align-self: stretch;
}
.state-note {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  color: var(--color-kh-muted);
}
.state-acts {
  justify-content: center;
}

@media (width >= 48rem) {
  .main {
    padding: 40px 32px 48px;
  }
  .dot {
    display: inline;
  }
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .next {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 18px 24px;
  }
  .state {
    padding: 36px 40px;
  }
  .state-rows {
    align-self: stretch;
    margin-inline: 0;
  }
}

/* Desktop: the 1440 artboard. */
@media (width >= 64rem) {
  .band-inner {
    padding-block: 22px;
  }
  .band-icon {
    width: 56px;
    height: 56px;
  }
  .band-title {
    font-size: var(--text-kh-section);
    line-height: var(--text-kh-section--line-height);
  }
  .main {
    padding: 48px 48px;
  }
  .main--list {
    grid-template-columns: minmax(0, 824fr) minmax(0, 448fr);
    gap: 32px;
  }
  .primary-title {
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
  .support {
    gap: 16px;
    padding: 24px;
  }
  .main--grid {
    gap: 32px;
  }
  .cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
  }
  .big {
    min-height: 56px;
    padding-inline: 40px;
    font-size: var(--text-kh-heading-compact);
    line-height: var(--text-kh-heading-compact--line-height);
  }
  .state-title {
    font-size: 2.25rem;
    line-height: 3.25rem;
  }
  .state-lede {
    font-size: var(--text-kh-lead);
    line-height: var(--text-kh-lead--line-height);
  }
  .state-rows {
    width: 100%;
  }
}
@media (width >= 80rem) {
  .main {
    padding-inline: 68px;
  }
}
</style>
