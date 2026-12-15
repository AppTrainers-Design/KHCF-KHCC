<script setup lang="ts">
import { ref } from 'vue'
import { Image, Minus, Plus } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { imaging as m, portalPath } from '@/data/khPortal'
import mri from '@/assets/portal/mri-brain.jpg'

/** Figma 108 · الأشعة (138:10098): the study, the dark viewer and the latest scans. */
const { to } = useDoor()
const { tx } = useLocalized()
useTitle(() => tx(m.title))
const zoomed = ref(false)
</script>

<template>
  <div>
    <div class="pt-head">
      <div>
        <h1 class="pt-title"><Image :size="26" aria-hidden="true" />{{ tx(m.title) }}</h1>
        <p class="pt-lede pt-pre">{{ tx(m.lede) }}</p>
      </div>
    </div>

    <div class="img-grid">
      <section class="pt-card study" aria-labelledby="img-study">
        <h2 id="img-study" class="pt-card-title">{{ tx(m.study) }}</h2>
        <p class="study-region pt-pre">{{ tx(m.region) }}</p>
        <p class="study-date">{{ tx(m.date) }}</p>
        <span class="pt-badge study-ready">{{ tx(m.ready) }}</span>
        <p class="study-note">{{ tx(m.disclaimer) }}</p>
        <RouterLink :to="to(portalPath('reports'))" class="pt-btn pt-btn--solid pt-btn--block">{{ tx(m.reports) }}</RouterLink>
      </section>

      <figure class="viewer" :class="{ zoomed }">
        <figcaption class="viewer-cap pt-pre">{{ tx(m.viewer) }}</figcaption>
        <div class="viewer-frame">
          <img :src="mri" :alt="tx(m.disclaimer)" width="380" height="380" />
        </div>
        <button type="button" class="viewer-zoom" :aria-pressed="zoomed" @click="zoomed = !zoomed">{{ tx(zoomed ? m.shrink : m.zoom) }}<component :is="zoomed ? Minus : Plus" :size="16" aria-hidden="true" /></button>
      </figure>

      <section class="pt-card scans" aria-labelledby="img-latest">
        <h2 id="img-latest" class="pt-card-title">{{ tx(m.latest) }}</h2>
        <div class="scan">
          <strong>{{ tx(m.item) }}</strong>
          <span>{{ tx(m.date) }}</span>
          <span class="scan-meta pt-pre">{{ tx(m.itemMeta) }}</span>
        </div>
        <button type="button" class="scan scan--thumb" :aria-pressed="zoomed" @click="zoomed = !zoomed">
          <img :src="mri" alt="" width="68" height="68" />
          <strong>{{ tx(m.image) }}</strong>
        </button>
      </section>
    </div>
  </div>
</template>

<style scoped>
.img-grid {
  display: grid;
  gap: 20px;
  align-items: start;
}
.study {
  display: grid;
  gap: 10px;
}
.study-region {
  color: var(--color-kh-primary);
  font-weight: 700;
}
.study-date {
  font-size: 0.9375rem;
  font-weight: 700;
}
.study-ready {
  justify-self: start;
  padding: 8px 16px;
  border-radius: 10px;
  font-weight: 700;
}
.study-ready::before {
  display: none;
}
.study-note {
  font-size: 0.875rem;
  font-weight: 700;
}
.viewer {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 18px 16px;
  border-radius: var(--pt-radius);
  background: #0b1b33;
  color: #fff;
}
.viewer-cap {
  font-size: 0.875rem;
  font-weight: 700;
}
.viewer-frame {
  width: min(100%, 380px);
  overflow: hidden;
  border-radius: 10px;
}
.viewer-frame img {
  width: 100%;
  transition: transform 0.35s ease;
}
.zoomed .viewer-frame img {
  transform: scale(1.5);
}
.viewer-zoom {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding-inline: 22px;
  border-radius: 10px;
  background: #fff;
  color: var(--color-kh-primary);
  font-size: 0.875rem;
  font-weight: 700;
}
.scans {
  display: grid;
  gap: 12px;
}
.scan {
  display: grid;
  gap: 6px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--color-kh-fog);
  text-align: start;
}
.scan strong {
  font-size: 0.9375rem;
}
.scan span {
  font-size: 0.875rem;
  font-weight: 700;
}
.scan-meta {
  color: var(--color-kh-primary);
}
.scan--thumb {
  display: flex;
  align-items: center;
  gap: 14px;
}
.scan--thumb img {
  width: 68px;
  height: 68px;
  border-radius: 8px;
}
.scan--thumb:hover strong {
  color: var(--color-kh-primary);
}

@media (width >= 64rem) {
  .img-grid {
    grid-template-columns: 300px minmax(0, 1fr) 300px;
    gap: 16px;
  }
  .viewer {
    min-height: 488px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .viewer-frame img {
    transition: none;
  }
}
/* 834 and 390 frames: no latest-scans card; tablets put the study beside the scan, phones put the scan first */
@media (width < 64rem) {
  .scans,
  .study-ready {
    display: none;
  }
}
@media (width < 48rem) {
  .viewer {
    order: -1;
  }
}
@media (width >= 48rem) and (width < 64rem) {
  .img-grid {
    grid-template-columns: 4fr 5fr;
    align-items: center;
  }
}
</style>
