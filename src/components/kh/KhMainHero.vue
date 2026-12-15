<script setup lang="ts">
import { ShieldCheck } from 'lucide-vue-next'
import type { Component } from 'vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized, type L10n } from '@/composables/useLocalized'

defineProps<{
  title: L10n
  badge?: L10n
  lede?: L10n
  accent?: L10n
  photo: string
  tone?: 'dark' | 'pink' | 'center'
  shortcuts?: { label: L10n; caption: L10n; path: string; icon: Component }[]
}>()
const { to } = useDoor()
const { l, tx } = useLocalized()
</script>

<template>
  <header class="main-hero" :class="tone && 'main-hero--' + tone">
    <div class="hero-inner">
      <div class="media"><img :src="photo" alt="" fetchpriority="high" /></div>
      <div class="kh-main-container copy-wrap">
        <div class="copy">
          <p v-if="badge" class="kh-tag"><ShieldCheck :size="17" aria-hidden="true" />{{ tx(badge) }}</p>
          <h1>{{ tx(title) }}<span v-if="accent">{{ ' ' + tx(accent) }}</span></h1>
          <p v-if="lede" class="lede">{{ tx(lede) }}</p>
          <div class="hero-actions"><slot name="actions" /></div>
        </div>
      </div>
    </div>
  </header>

  <div v-if="shortcuts?.length" class="kh-page quick-wrap">
    <nav class="quick" :aria-label="l('روابط سريعة', 'Quick links')">
      <ul>
        <li v-for="item in shortcuts" :key="item.label.ar">
          <RouterLink :to="to(item.path)">
            <span class="quick-icon"><component :is="item.icon" :size="22" aria-hidden="true" /></span>
            <span class="quick-copy">
              <strong>{{ tx(item.label) }}</strong>
              <span>{{ tx(item.caption) }}</span>
            </span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.main-hero {
  background: linear-gradient(90deg, #e1efff, #f2f8ff);
}
.main-hero--dark { color: #fff; background: #07234a; }
.main-hero--dark .lede { color: #e0efff; }
.main-hero--dark .copy h1 span { color: #a9d9ff; }
.main-hero--dark .media::after { background: linear-gradient(transparent 58%, #07234a); }
.main-hero--pink .kh-tag { background: #fbe4ed; color: #8a2656; }
.main-hero--pink .copy h1 span { color: #9f3260; }
.main-hero--center { background: linear-gradient(90deg, #fff, #eaf5ff); }

.hero-inner {
  max-width: 1440px;
  margin-inline: auto;
  position: relative;
}

.media {
  position: relative;
  height: clamp(235px, 48vw, 330px);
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
  background: linear-gradient(transparent 58%, var(--color-kh-fog));
  pointer-events: none;
}

.copy {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 9px;
  padding-block: 24px 32px;
}

.copy h1 {
  font-size: clamp(2rem, 3vw, 38px);
  line-height: 1.35;
  font-weight: 800;
  text-wrap: balance;
}

.copy h1 span { color: var(--color-kh-brand); }
.copy .kh-tag { gap: 6px; padding: 3px 12px; }
.lede { max-width: 565px; color: var(--color-kh-body); }

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-block-start: 9px;
}

.quick-wrap {
  padding-block: 16px 10px;
}

.quick {
  background: #fff;
  border: 1px solid var(--color-kh-card-line);
  border-radius: var(--radius-kh-20);
  box-shadow: var(--shadow-kh-lift);
}

.quick ul {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px;
  padding: 12px;
}

.quick a {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 100%;
  padding: 12px;
  border-radius: var(--radius-kh-12);
}

.quick a:hover {
  background-color: var(--color-kh-fog);
}

.quick-copy {
  display: grid;
  color: var(--color-kh-body);
  font-size: var(--text-kh-small);
}

.quick-copy strong {
  color: var(--color-kh-ink);
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
}

.quick-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  color: var(--color-kh-primary);
  background: var(--color-kh-sky);
  border-radius: 50%;
}

li:nth-child(2) .quick-icon { background: var(--color-kh-mint); }
li:nth-child(3) .quick-icon { background: var(--color-kh-lilac); }
li:nth-child(4) .quick-icon { background: var(--color-kh-peach); }

@media (width < 36rem) {
  .quick a { flex-direction: column; align-items: flex-start; }
  .quick-icon { width: 44px; height: 44px; }
  .quick-icon svg { width: 24px; height: 24px; }
  .quick-copy { font-size: var(--text-kh-small); }
  .quick-copy strong { font-size: var(--text-kh-body); }
}

@media (width >= 64rem) {
  .media {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    width: min(42%, 574px);
    height: auto;
  }

  .media::after { background: linear-gradient(to left, transparent 66%, #ebf5ff); }
  .media:dir(rtl)::after { background: linear-gradient(to right, transparent 66%, #ebf5ff); }
  .main-hero--dark .media::after { background: linear-gradient(to left, transparent 64%, #07234a); }
  .main-hero--dark .media:dir(rtl)::after { background: linear-gradient(to right, transparent 64%, #07234a); }
  .main-hero--center .media { inset-block: 20px 24px; inset-inline-end: 68px; border-radius: 20px; overflow: hidden; }
  .main-hero--center .media img { object-fit: contain; }
  .main-hero--center .media::after { display: none; }
  .copy-wrap { width: calc(100% - 2 * var(--kh-gutter, 96px)); max-width: 1248px; }
  .copy { min-height: 352px; width: 56%; max-width: 650px; padding-block: 34px 56px; }
  .quick-wrap { position: relative; margin-block-start: -32px; padding-block-start: 0; }
  .quick ul { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); grid-template-columns: none; align-items: stretch; min-height: 84px; gap: 0; padding: 12px 8px; }
  .quick li + li { border-inline-start: 1px solid var(--color-kh-line); }
  .quick a { padding: 6px 10px; }
}
</style>
