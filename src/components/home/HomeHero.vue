<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { hero, quickLinks, type QuickId } from '@/data/landing'
import consult from '@/assets/home/hero-consult.png'
import shield from '@/assets/home/icons/shield.svg'
import heart from '@/assets/home/icons/heart.svg'
import doctor from '@/assets/home/icons/doctor.svg'
import tracking from '@/assets/home/icons/tracking.svg'
import plane from '@/assets/home/icons/plane.svg'
import insurance from '@/assets/home/icons/insurance.svg'

/** Figma Web / Hero / Homepage and 03 · Quick access: the photograph, the promise, the two first actions. */
const { tx, l } = useLocalized()
const { to } = useDoor()
const icons: Record<QuickId, string> = { doctor, track: tracking, international: plane, insurance }
</script>

<template>
  <section class="hero" aria-labelledby="home-title">
    <div class="media">
      <img :src="consult" alt="" width="500" height="366" fetchpriority="high" />
    </div>
    <div class="kh-page">
      <div class="copy">
        <p class="badge">
          <img :src="shield" alt="" width="22" height="22" />
          <span>{{ tx(hero.badge) }}</span>
        </p>
        <h1 id="home-title" class="h1">
          <span class="block">{{ tx(hero.title[0]) }}</span>
          <span class="block text-kh-brand">{{ tx(hero.title[1]) }}</span>
        </h1>
        <p class="lede">{{ tx(hero.lede) }}</p>
        <div class="actions">
          <RouterLink :to="to(hero.treatment.path)" class="kh-btn kh-btn--primary action">{{ tx(hero.treatment.label) }}</RouterLink>
          <RouterLink :to="to(hero.donate.path)" class="kh-btn kh-btn--donate action">
            <img :src="heart" alt="" width="20" height="20" />
            {{ tx(hero.donate.label) }}
          </RouterLink>
        </div>
      </div>
    </div>
  </section>

  <div class="kh-page quick-wrap">
    <nav class="quick" :aria-label="l('روابط سريعة', 'Quick links')">
      <ul class="shortcuts">
        <li v-for="item in quickLinks" :key="item.id">
          <RouterLink :to="to(item.path)" class="shortcut">
            <span class="shortcut-icon" :class="`tone-${item.id}`">
              <img :src="icons[item.id]" alt="" width="36" height="36" />
            </span>
            <span class="shortcut-copy">
              <span class="shortcut-title">{{ tx(item.title) }}</span>
              <span class="shortcut-text">{{ tx(item.text) }}</span>
            </span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  background: var(--color-kh-fog);
}

/* Phones: the photograph sits on top and dissolves into the fog. */
.media {
  position: relative;
  height: clamp(257px, 52vw, 420px);
  overflow: hidden;
}
.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgb(240 247 255 / 0) 62%, var(--color-kh-fog));
}

.copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  padding-block: 24px;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 16px;
  border-radius: 99px;
  background: var(--color-kh-sky);
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
}
.badge img {
  width: 18px;
  height: 18px;
}
.h1 {
  font-size: 2rem;
  line-height: 2.875rem;
  font-weight: 800;
  text-wrap: balance;
}
.h1:lang(en) {
  font-size: 1.75rem;
  line-height: 2.375rem;
}
.lede {
  font-size: 1.125rem;
  line-height: 1.625rem;
  font-weight: 500;
  color: var(--color-kh-body);
}
.actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  width: 100%;
  max-width: 500px;
}
.action {
  min-height: 50px;
  font-size: 1.125rem;
  line-height: 1.75rem;
}

/* Desktop: Web / Hero / Desktop, 1440 × 352. The photograph covers the first 574px of the artboard
   and stops 120px short of the 650px copy column; never narrower than 30% on small laptops. */
@media (width >= 48rem) {
  .hero {
    min-height: 352px;
  }
  .media {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    width: max(30%, calc(100% - 32px - 770px));
    height: auto;
  }
  .media::after {
    background: linear-gradient(to right, rgb(240 247 255 / 0) 86.5%, var(--color-kh-fog));
  }
  .media:dir(ltr)::after {
    background: linear-gradient(to left, rgb(240 247 255 / 0) 86.5%, var(--color-kh-fog));
  }
  .copy {
    position: relative;
    gap: 9px;
    width: 650px;
    min-height: 352px;
    justify-content: center;
    padding-block: 0 22px;
  }
  .badge {
    gap: 6px;
    padding: 3px 12px;
    color: var(--color-kh-primary);
  }
  .badge img {
    width: 17px;
    height: 17px;
  }
  .h1 {
    font-size: var(--text-kh-page-heading);
    line-height: var(--text-kh-page-heading--line-height);
  }
  .h1:lang(en) {
    font-size: 2.125rem;
    line-height: 3rem;
  }
  .lede {
    max-width: 565px;
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .actions {
    display: flex;
    width: auto;
    margin-top: 9px;
  }
  .action {
    min-width: 142px;
    min-height: 44px;
    padding-inline: 26px;
    border-radius: var(--radius-kh-12);
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
}
@media (width >= 80rem) {
  .media {
    width: max(30%, calc(100% - max(0px, (100% - 1440px) / 2) - 64px - 770px));
  }
}
@media (width >= 90rem) {
  .media {
    width: calc(100% - max(0px, (100% - 1440px) / 2) - 96px - 770px);
  }
}

/* Quick access: one lifted card; on desktop it rides 56px up over the hero. */
.quick-wrap {
  position: relative;
  z-index: 1;
}
.quick {
  padding: 18px 14px;
  border-radius: var(--radius-kh-16);
  background: #fff;
  box-shadow: var(--shadow-kh-lift);
}
.shortcuts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px 12px;
}
.shortcut {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  height: 100%;
  border-radius: var(--radius-kh-10);
  text-align: center;
}
.shortcut-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 99px;
}
.shortcut-icon img {
  width: 26px;
  height: 26px;
}
.tone-doctor {
  background: var(--color-kh-sky);
}
.tone-track {
  background: var(--color-kh-mint);
}
.tone-international {
  background: var(--color-kh-lilac);
}
.tone-insurance {
  background: var(--color-kh-peach);
}
.shortcut-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.shortcut-title {
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
}
.shortcut-text {
  display: none;
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 500;
  color: var(--color-kh-body);
}
.shortcut:hover .shortcut-title {
  color: var(--color-kh-primary);
  text-decoration: underline;
}

@media (width >= 40rem) {
  .shortcut {
    flex-direction: row;
    align-items: center;
    gap: 12px;
    text-align: start;
  }
  .shortcut-title {
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .shortcut-text {
    display: block;
  }
}
@media (width >= 64rem) {
  .quick-wrap {
    margin-top: -32px;
  }
  .quick {
    padding: 13px 8px;
  }
  .shortcuts {
    display: flex;
    gap: 0;
  }
  .shortcuts li {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
  }
  /* Divider: 44px hairlines between the four shortcuts. */
  .shortcuts li + li::before {
    content: '';
    position: absolute;
    inset-inline-start: 0;
    top: 50%;
    width: 1px;
    height: 44px;
    translate: 0 -50%;
    background: var(--color-kh-line);
  }
  .shortcut {
    min-height: 60px;
    gap: 10px;
    padding-inline: 10px;
  }
  .shortcut-icon {
    width: 44px;
    height: 44px;
  }
  .shortcut-icon img {
    width: 22px;
    height: 22px;
  }
  .shortcut-copy {
    gap: 0;
  }
  .shortcut-title {
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .shortcut-text {
    font-size: var(--text-kh-small);
    line-height: var(--text-kh-small--line-height);
  }
}

@media (48rem <= width < 64rem) {
  .hero, .copy { min-height: 344px; }
  .media { width: 47%; }
  .copy { width: 52%; padding-block: 18px 46px; }
  .h1, .h1:lang(en) { font-size: 2rem; line-height: 1.35; }
  .actions { width: 100%; flex-wrap: wrap; }
  .action { flex: 1; min-width: 130px; padding-inline: 10px; }
  .quick-wrap { margin-top: -32px; }
  .quick { padding: 24px; }
  .shortcut { min-height: 52px; }
}

.action { white-space: normal; }
@media (width < 48rem) {
  .action:lang(en) { font-size: 1rem; padding-inline: 6px; }
}

/* Figma intro, frames 199:15862 through 204:16554. The final state is the static layout. */
@media (prefers-reduced-motion: no-preference) {
  .media { animation: reveal-photo .75s ease-out; }
  .badge, .h1 span, .lede, .actions, .shortcuts li {
    animation: enter .4s ease-out backwards;
  }
  .h1 span { animation-delay: .16s; }
  .h1 span + span { animation-delay: .32s; }
  .lede, .actions { animation-delay: .46s; }
  .shortcuts li { animation-delay: .55s; }
  .shortcuts li:nth-child(2) { animation-delay: .63s; }
  .shortcuts li:nth-child(3) { animation-delay: .71s; }
  .shortcuts li:nth-child(4) { animation-delay: .79s; }
  .hero:focus-within *, .quick:focus-within li { animation: none; }
}
@keyframes reveal-photo {
  from { clip-path: inset(17% 17% round 140px); opacity: .65; }
  to { clip-path: inset(0 round 0); opacity: 1; }
}
@keyframes enter {
  from { opacity: 0; transform: translateY(10px); }
}
</style>
