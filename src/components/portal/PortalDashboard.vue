<script setup lang="ts">
import { ArrowLeft, ArrowUpLeft, Check, Clock } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { khTarget } from '@/data/khPages'
import { appointments, dashboard as d, doctors, portalPath } from '@/data/khPortal'
import { DOCTOR_PHOTOS } from './photos'
import PortalCalendar from './PortalCalendar.vue'
import PortalIcon from './PortalIcon.vue'
import welcome from '@/assets/portal/welcome-patient.webp'

/** Figma 26 · لوحة المريض (65:1510). */
const { to } = useDoor()
const { tx } = useLocalized()
useTitle(() => tx(d.title))
const go = (view: string) => to(portalPath(view))
const site = (frame: string) => to(khTarget(frame) ?? '')
const doctor = (id: string) => doctors.find((item) => item.id === id)!
</script>

<template>
  <div class="dash">
    <div class="pt-head dash-head">
      <h1 class="pt-title">{{ tx(d.title) }}</h1>
      <RouterLink :to="go('requests/new')" class="pt-btn pt-btn--navy dash-new">{{ tx(d.newRequest) }}</RouterLink>
    </div>

    <div class="dash-grid">
      <div class="dash-row row-top">
      <section class="hero" aria-labelledby="dash-welcome">
        <div class="hero-copy">
          <h2 id="dash-welcome" class="hero-title">{{ tx(d.welcome) }}</h2>
          <p class="hero-line">{{ tx(d.welcomeLine) }}</p>
          <p class="hero-file pt-pre">{{ tx(d.file) }}</p>
          <p class="hero-short hero-short--phone">{{ tx(d.phoneLine) }}</p>
          <p class="hero-short hero-short--tablet">{{ tx(d.tabletLine) }}</p>
          <RouterLink :to="go('account')" class="hero-btn hero-btn--wide">{{ tx(d.profile) }}</RouterLink>
          <RouterLink :to="go('requests/new')" class="hero-btn hero-btn--narrow">{{ tx(d.newRequest) }}</RouterLink>
        </div>
        <img class="hero-photo" :src="welcome" alt="" width="198" height="264" />
      </section>

      <div class="pt-card cal-card">
        <PortalCalendar :marked="appointments.map((a) => a.day)" all-filled @select="$router.push(go('appointments'))" />
      </div>

      <section class="pt-card upcoming" aria-labelledby="dash-upcoming">
        <div class="card-head">
          <h2 id="dash-upcoming" class="pt-card-title">{{ tx(d.upcoming) }}</h2>
          <RouterLink :to="go('appointments')" class="pt-link">{{ tx(d.all) }} <ArrowLeft class="kh-flip" :size="16" aria-hidden="true" /></RouterLink>
        </div>
        <div class="cal-inline">
          <PortalCalendar :marked="appointments.map((a) => a.day)" all-filled @select="$router.push(go('appointments'))" />
        </div>
        <ul class="appts">
          <li v-for="appt in appointments" :key="appt.day" class="appt">
            <img :src="DOCTOR_PHOTOS[appt.doctor]" alt="" width="41" height="41" />
            <div class="appt-who"><strong>{{ tx(doctor(appt.doctor).name) }}</strong><span>{{ tx(appt.date) }}</span></div>
            <div class="appt-when"><strong>{{ tx(appt.time) }}</strong><span>{{ tx(appt.kind) }}</span></div>
          </li>
        </ul>
      </section>
      </div>

      <div class="dash-row row-mid">
      <section class="pt-card vitals" aria-labelledby="dash-vitals">
        <h2 id="dash-vitals" class="pt-card-title pt-pre">{{ tx(d.vitals) }}</h2>
        <ul class="vitals-list">
          <li v-for="item in d.vitalsList" :key="item.icon" class="vital">
            <div><span class="vital-label">{{ tx(item.label) }}</span><strong class="vital-value">{{ tx(item.value) }}</strong></div>
            <span class="vital-icon" :class="item.tone"><PortalIcon :name="item.icon" :size="28" /></span>
          </li>
        </ul>
      </section>

      <section class="pt-card team" aria-labelledby="dash-team">
        <h2 id="dash-team" class="pt-card-title">{{ tx(d.team) }}</h2>
        <ul class="team-list">
          <li v-for="person in doctors" :key="person.id">
            <RouterLink :to="site(person.to)" class="member">
              <img :src="DOCTOR_PHOTOS[person.id]" alt="" width="72" height="72" />
              <strong>{{ tx(person.name) }}</strong>
              <span>{{ tx(person.specialty) }}</span>
            </RouterLink>
          </li>
        </ul>
      </section>
      </div>

      <ul class="summary">
        <li v-for="item in d.summary" :key="item.view">
          <RouterLink :to="go(item.view)" class="pt-card stat">
            <span class="pt-tile" :class="`pt-tile--${item.tone}`"><PortalIcon :name="item.icon" :size="22" /></span>
            <span class="stat-copy"><span>{{ tx(item.label) }}</span><strong>{{ item.value }}</strong></span>
            <ArrowUpLeft class="kh-flip stat-arrow" :size="18" aria-hidden="true" />
          </RouterLink>
        </li>
      </ul>

      <div class="dash-row row-end">
      <section class="pt-card latest" aria-labelledby="dash-latest">
        <div class="card-head">
          <h2 id="dash-latest" class="pt-card-title latest-title">{{ tx(d.latest) }}</h2>
          <span class="pt-badge">{{ tx(d.latestBadge) }}</span>
        </div>
        <div class="latest-kind"><strong>{{ tx(d.latestKind) }}</strong><span dir="ltr">DEMO-2048</span></div>
        <ol class="track">
          <li v-for="(step, i) in d.latestSteps" :key="step.ar" :class="['done', 'now', 'next'][i]">
            <span class="track-dot"><Check v-if="!i" :size="16" aria-hidden="true" /><template v-else>{{ i + 1 }}</template></span>
            <span class="track-label">{{ tx(step) }}</span>
          </li>
        </ol>
        <p class="pt-note"><Clock :size="18" aria-hidden="true" />{{ tx(d.latestNote) }}</p>
        <RouterLink :to="go('requests/DEMO-2048')" class="latest-link">
          <span>{{ tx(d.latestLink) }}</span><ArrowLeft class="kh-flip" :size="18" aria-hidden="true" />
        </RouterLink>
      </section>

      <section class="pt-card before" aria-labelledby="dash-before">
        <h2 id="dash-before" class="pt-card-title before-title">{{ tx(d.before) }}</h2>
        <ul class="before-list">
          <li v-for="item in d.beforeLinks" :key="item.to">
            <RouterLink :to="site(item.to)" class="before-link">
              <span class="pt-tile" :class="`pt-tile--${item.tone}`"><PortalIcon :name="item.icon" :size="20" /></span>
              {{ tx(item.label) }}
            </RouterLink>
          </li>
        </ul>
      </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dash-new {
  display: none;
}
/* phones and tablets: the hero carries the new-request action and the title steps aside, as in the 390 and 834 frames */
.dash-head {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.hero-btn--wide {
  display: none !important;
}
.hero-btn--narrow {
  border: 0 !important;
  background: #103b81 !important;
}
.dash-grid,
.dash-row {
  display: grid;
  gap: 16px;
}
.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

/* welcome */
.hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  min-height: 200px;
  overflow: hidden;
  padding: 24px 20px 0;
  border-radius: var(--pt-radius);
  background: linear-gradient(135deg, #2b8dff, #0261e6);
  color: #fff;
}
.hero-copy {
  align-self: center;
  padding-block-end: 24px;
}
.hero-title {
  font-size: 1.5rem;
  line-height: 2.25rem;
  font-weight: 700;
}
.hero-line {
  margin-block-start: 6px;
  font-size: 0.9375rem;
  font-weight: 700;
  opacity: 0.92;
}
.hero-file {
  margin-block-start: 8px;
  font-size: 0.8125rem;
  font-weight: 700;
}
.hero-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 146px;
  min-height: 44px;
  margin-block-start: 16px;
  padding-inline: 18px;
  border: 1px solid rgb(255 255 255 / 0.55);
  border-radius: 99px;
  background: rgb(255 255 255 / 0.16);
  color: #fff;
  font-size: 0.875rem;
  font-weight: 700;
  transition: background-color 0.15s ease;
}
.hero-btn:hover {
  background: rgb(255 255 255 / 0.28);
}
.hero-photo {
  width: 150px;
  height: auto;
  margin-inline-end: -6px;
}

/* below 64rem the rows dissolve into one grid and the calendar moves into the upcoming card */
.hero-line,
.hero-file,
.hero-short--tablet,
.cal-card {
  display: none;
}
.hero-short {
  margin-block-start: 6px;
  font-size: 0.875rem;
  font-weight: 700;
  opacity: 0.92;
}
.dash-row {
  display: contents;
}
.dash {
  /* the hero runs edge to edge on phones and tablets */
  --bleed: 16px;
}
.hero {
  margin-inline: calc(var(--bleed) * -1);
  margin-block-start: -20px;
  border-radius: 0;
}
.cal-inline {
  margin-block-start: 14px;
  padding: 12px;
  border-radius: 16px;
  background: var(--pt-bg, #f4f7fb);
}
.upcoming {
  order: 1;
}
.vitals {
  order: 2;
}
.team {
  order: 3;
}
.summary {
  order: 4;
}
.latest {
  order: 5;
}
.before {
  order: 6;
}
.member span {
  display: none;
}

/* appointments */
.cal-card {
  padding: 16px;
}
.appts {
  margin-block-start: 14px;
}
.appt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-block: 12px;
  border-block-end: 1px solid var(--pt-line);
}
.appt:last-child {
  border-block-end: 0;
}
.appt img {
  flex: none;
  width: 41px;
  height: 41px;
  border-radius: 50%;
  object-fit: cover;
}
.appt-who,
.appt-when {
  display: grid;
  gap: 2px;
}
.appt-who {
  flex: 1;
}
.appt strong {
  color: var(--color-kh-ink);
  font-size: 0.8125rem;
}
.appt-when strong {
  color: var(--color-kh-primary);
}
.appt span {
  color: var(--color-kh-muted);
  font-size: 0.75rem;
}
.appt-when {
  text-align: end;
}

/* readings */
.vitals-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-block-start: 16px;
}
.vital {
  display: flex;
  flex-direction: column-reverse;
  gap: 10px;
  padding: 14px 12px;
  border: 1px solid var(--pt-line);
  border-radius: 14px;
  background: #f8fafe;
}
.vital div {
  display: grid;
  gap: 4px;
}
.vital-label {
  color: var(--color-kh-ink);
  font-size: 0.8125rem;
  font-weight: 700;
}
.vital-value {
  color: var(--color-kh-ink);
  font-size: 0.9375rem;
  white-space: nowrap;
}
.vital-icon {
  color: var(--color-kh-primary);
}
.vital-icon.red {
  color: #e5484d;
}

/* team */
.team-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-block-start: 16px;
}
.member {
  display: grid;
  justify-items: center;
  gap: 4px;
  text-align: center;
}
.member img {
  width: 72px;
  height: 72px;
  margin-block-end: 6px;
  border-radius: 50%;
  object-fit: cover;
  transition: transform 0.2s ease;
}
.member:hover img {
  transform: scale(1.04);
}
.member strong {
  color: var(--color-kh-ink);
  font-size: 0.8125rem;
}
.member span {
  color: var(--color-kh-teal);
  font-size: 0.75rem;
  font-weight: 700;
}
.member:hover strong {
  color: var(--color-kh-primary);
}

/* summary */
.summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.stat {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  height: 100%;
  padding: 14px;
  transition: box-shadow 0.2s ease;
}
.stat:hover {
  box-shadow: 0 10px 24px rgb(16 41 70 / 0.1);
}
.stat-copy {
  display: grid;
}
.stat-copy span {
  color: var(--color-kh-ink);
  font-size: 0.875rem;
  font-weight: 700;
}
.stat-copy strong {
  color: var(--color-kh-ink);
  font-size: 1.5rem;
  line-height: 2rem;
}
.stat-arrow {
  display: none;
  color: var(--color-kh-muted);
}

/* latest request */
.latest-title,
.before-title {
  font-size: 1.25rem;
}
.latest-kind {
  display: grid;
  gap: 4px;
  margin-block-start: 18px;
}
.latest-kind strong {
  color: var(--color-kh-ink);
  font-size: 1rem;
}
.latest-kind span {
  justify-self: start;
  color: var(--color-kh-body);
  font-size: 0.875rem;
  font-weight: 700;
}
.track {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-block: 22px 18px;
}
.track li {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 10px;
}
/* the rail from each dot to the next */
.track li + li::before {
  content: '';
  position: absolute;
  top: 16px;
  inset-inline-end: 50%;
  width: 100%;
  height: 3px;
  background: #dde5ee;
}
.track li.now::before {
  background: var(--color-kh-primary);
}
.track-dot {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 2px solid #dde5ee;
  border-radius: 50%;
  background: #fff;
  color: var(--color-kh-body);
  font-size: 0.875rem;
  font-weight: 700;
}
.done .track-dot {
  border-color: var(--color-kh-teal);
  background: var(--color-kh-teal);
  color: #fff;
}
.now .track-dot {
  border-color: var(--color-kh-primary);
  background: var(--color-kh-primary);
  color: #fff;
}
.track-label {
  color: var(--color-kh-body);
  font-size: 0.875rem;
  font-weight: 700;
}
.done .track-label {
  color: var(--color-kh-teal);
}
.now .track-label {
  color: var(--color-kh-primary);
}
.latest-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-block-start: 22px;
  color: var(--color-kh-primary);
  font-size: 0.9375rem;
  font-weight: 700;
}
.latest-link:hover span {
  text-decoration: underline;
}

/* before your visit */
.before-list {
  display: grid;
  gap: 10px;
  margin-block-start: 16px;
}
.before-link {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 56px;
  padding: 8px 14px;
  border-radius: 14px;
  background: #f4f8fd;
  color: var(--color-kh-ink);
  font-size: 0.9375rem;
  font-weight: 700;
  transition: background-color 0.15s ease;
}
.before-link:hover {
  background: var(--color-kh-sky);
}

@media (width >= 48rem) {
  .dash-grid,
  .dash-row {
    gap: 20px;
  }
  .dash {
    --bleed: 24px;
  }
  .dash-grid {
    grid-template-columns: 448fr 322fr;
    grid-template-areas:
      'hero hero'
      'vitals vitals'
      'team team'
      'summary summary'
      'latest upcoming'
      'before upcoming';
    align-items: start;
  }
  .hero { grid-area: hero; margin-block-start: -24px; }
  .vitals { grid-area: vitals; }
  .team { grid-area: team; }
  .summary { grid-area: summary; }
  .latest { grid-area: latest; }
  .before { grid-area: before; }
  .upcoming { grid-area: upcoming; }
  .hero-short--phone {
    display: none;
  }
  .before-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .before-link {
    flex-direction: column;
    justify-content: center;
    text-align: center;
  }
  .hero-short--tablet {
    display: block;
  }
  .hero-photo {
    width: 180px;
  }
  .vital {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .stat {
    flex-direction: row;
    align-items: center;
    gap: 14px;
    padding: 18px;
  }
  .stat-copy {
    flex: 1;
  }
}

@media (width >= 64rem) {
  .dash-new {
    display: inline-flex;
    min-width: 172px;
  }
  .dash-head {
    position: static;
    width: auto;
    height: auto;
    overflow: visible;
    clip-path: none;
  }
  .hero-btn--wide {
    display: inline-flex !important;
  }
  .hero-btn--narrow {
    display: none !important;
  }
  .dash-grid {
    grid-template-columns: none;
    grid-template-areas: none;
  }
  .dash-row {
    display: grid;
  }
  .hero,
  .vitals,
  .team,
  .summary,
  .latest,
  .before,
  .upcoming {
    grid-area: auto;
    order: 0;
  }
  .hero {
    margin: 0;
    border-radius: var(--pt-radius);
  }
  .hero-line,
  .hero-file {
    display: block;
  }
  .hero-short--tablet,
  .cal-inline {
    display: none;
  }
  .cal-card {
    display: block;
  }
  .member span {
    display: block;
  }
  .before-list {
    grid-template-columns: none;
  }
  .before-link {
    flex-direction: row;
    justify-content: flex-start;
    text-align: start;
  }
  /* the design's column widths: 328 · 414 · 376, then 738 · 394, then 712 · 414 */
  .row-top {
    grid-template-columns: 328fr 414fr 376fr;
  }
  .hero {
    grid-column: auto;
    min-height: 288px;
  }
  .row-mid {
    grid-template-columns: 738fr 394fr;
  }
  .row-end {
    grid-template-columns: 712fr 414fr;
    align-items: start;
  }
  .hero-photo {
    width: 170px;
  }
  .hero-title {
    font-size: 1.125rem;
    line-height: 1.75rem;
  }
  .hero-line {
    margin-block-start: 22px;
    font-size: 0.875rem;
  }
  .vital-value {
    font-size: 1.25rem;
  }
  .vital-label {
    font-size: 0.875rem;
  }
  .stat-arrow {
    display: block;
  }
  .stat {
    padding: 20px 24px;
  }
  .before-list {
    grid-template-columns: repeat(3, 1fr);
  }
  .before-link {
    flex-direction: column;
    justify-content: center;
    min-height: 88px;
    gap: 8px;
    font-size: 0.8125rem;
  }
}
</style>
