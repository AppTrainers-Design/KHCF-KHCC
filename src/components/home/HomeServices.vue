<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { services, type ServiceId } from '@/data/landing'
import clinic from '@/assets/home/service-clinic.png'
import physician from '@/assets/home/service-physician.png'
import visit from '@/assets/home/service-visit.png'
import detection from '@/assets/home/service-detection.png'
import support from '@/assets/home/service-support.png'
import arrow from '@/assets/home/icons/arrow.svg'

/** Figma 05 · Patient services: five content cards; phones get the compact row variant. */
const { tx } = useLocalized()
const { to } = useDoor()
const images: Record<ServiceId, string> = { clinic, physician, visit, detection, support }
</script>

<template>
  <section class="kh-container section" aria-labelledby="home-services">
    <div class="kh-heading">
      <p class="kh-tag">{{ tx(services.tag) }}</p>
      <h2 id="home-services" class="kh-title">{{ tx(services.title) }}</h2>
    </div>
    <ul class="list">
      <li v-for="item in services.items" :key="item.id">
        <RouterLink :to="to(item.path)" class="card">
          <span class="media">
            <img :src="images[item.id]" alt="" width="164" height="124" loading="lazy" />
          </span>
          <span class="body">
            <span class="card-title">{{ tx(item.title) }}</span>
            <span class="card-text">{{ tx(item.text) }}</span>
            <span class="go">
              <span class="kh-circle circle">
                <img :src="arrow" alt="" width="24" height="24" class="kh-flip" />
              </span>
            </span>
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-block: 0;
}
.list {
  display: grid;
  gap: 12px;
}

/* Phones: Compact / service rows. */
.card {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 100%;
  padding: 10px;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-10);
  background: #fff;
  overflow: hidden;
  transition: box-shadow 0.15s;
}
.card:hover {
  box-shadow: var(--shadow-kh-lift);
}
.media {
  flex: none;
  width: 100px;
  height: 82px;
  overflow: hidden;
  border-radius: var(--radius-kh-8);
}
.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.body {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.card-title {
  flex: 1;
  font-size: 1.0625rem;
  line-height: 1.75rem;
  font-weight: 700;
}
.card-text {
  display: none;
}
.go {
  display: flex;
  justify-content: flex-end;
}
.circle {
  width: 34px;
  height: 34px;
}
.circle img {
  width: 20px;
  height: 20px;
}
.card:hover .card-title {
  color: var(--color-kh-primary);
}
.card:hover .circle {
  border-color: var(--color-kh-primary);
}

/* Tablets up: KHCF • Content card. */
@media (width >= 64rem) {
  .list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .card {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 0;
    border-radius: var(--radius-kh-16);
    box-shadow: var(--shadow-kh-lift);
  }
  .media {
    width: 100%;
    height: auto;
    aspect-ratio: 232 / 175.16;
    border-radius: 0;
  }
  .body {
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
    padding: 12px 14px;
  }
  .card-title {
    flex: none;
    font-size: var(--text-kh-heading-compact);
    line-height: var(--text-kh-heading-compact--line-height);
  }
  .card-text {
    display: block;
    min-height: 52px;
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
    font-weight: 500;
    color: var(--color-kh-body);
  }
  .circle {
    width: 36px;
    height: 36px;
  }
  .circle img {
    width: 21px;
    height: 21px;
  }
}
@media (width >= 64rem) {
  .section {
    gap: 24px;
    padding-block: 0;
  }
  .list {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  .card-title {
    font-size: var(--text-kh-emphasis);
    line-height: var(--text-kh-emphasis--line-height);
  }
}

@media (48rem <= width < 64rem) {
  .list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .card { padding: 8px; }
  .media { width: 88px; height: 80px; }
}

.card-title { overflow-wrap: anywhere; }
@media (prefers-reduced-motion: no-preference) {
  .list:not(:focus-within) li { animation: service-wave .46s .6s ease-out backwards; }
  .list li:nth-child(2) { animation-delay: .68s; }
  .list li:nth-child(3) { animation-delay: .76s; }
  .list li:nth-child(4) { animation-delay: .84s; }
  .list li:nth-child(5) { animation-delay: .92s; }
}
@keyframes service-wave {
  from { opacity: .35; transform: translateY(12px); }
}
</style>
