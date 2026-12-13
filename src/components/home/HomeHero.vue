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

/** Figma 02 · Hero and 03 · Quick access: the photograph, the promise, the two first actions. */
const { tx, l } = useLocalized()
const { to } = useDoor()
const icons: Record<QuickId, string> = { doctor, track: tracking, international: plane, insurance }
</script>

<template>
  <section class="hero" aria-labelledby="home-title">
    <div class="media">
      <img :src="consult" alt="" width="500" height="366" fetchpriority="high" />
    </div>
    <div class="kh-container">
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

  <div class="kh-container quick-wrap">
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

/* Phones and tablets: the photograph sits on top and dissolves into the fog. */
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

/* Desktop: the photograph takes the far half and fades under the copy (1440 artboard). */
@media (width >= 64rem) {
  .hero {
    min-height: 548px;
  }
  /* Figma: the photo is 706 of the 1440 artboard, stopping 28px inside the 706px H1 frame that
     ends at the 56px gutter; never narrower than 40% on small laptops. */
  .media {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    width: max(40%, calc(100% - 32px - 678px));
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
    gap: 20px;
    width: 581px;
    min-height: 548px;
    justify-content: center;
    padding-block: 56px 96px;
  }
  .badge {
    font-size: 1rem;
    line-height: 1.625rem;
  }
  .badge img {
    width: 22px;
    height: 22px;
  }
  .h1 {
    font-size: 4rem;
    line-height: 5.1875rem;
  }
  .h1:lang(en) {
    font-size: 3rem;
    line-height: 3.75rem;
  }
  .lede {
    max-width: 504px;
    font-size: 1.5rem;
    line-height: 2rem;
  }
  .action {
    min-height: 64px;
    font-size: var(--text-kh-heading-compact);
    line-height: var(--text-kh-heading-compact--line-height);
  }
}
@media (width >= 80rem) {
  .media {
    width: max(40%, calc(100% - max(0px, (100% - 1440px) / 2) - 56px - 678px));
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
    margin-top: -56px;
  }
  .quick {
    padding: 32px 24px;
  }
  .shortcuts {
    display: flex;
    gap: 33px;
  }
  .shortcuts li {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
  }
  /* Divider: 86px hairlines between the four shortcuts. */
  .shortcuts li + li::before {
    content: '';
    position: absolute;
    inset-inline-start: -17px;
    top: 50%;
    width: 1px;
    height: 86px;
    translate: 0 -50%;
    background: var(--color-kh-line);
  }
  .shortcut-icon {
    width: 68px;
    height: 68px;
  }
  .shortcut-icon img {
    width: 36px;
    height: 36px;
  }
  .shortcut-title {
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
}
</style>
