<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { newsCards, type NewsCardId } from '@/data/landing'
import radiation from '@/assets/home/news-radiation.png'
import lab from '@/assets/home/news-lab.png'
import awareness from '@/assets/home/news-awareness.png'
import arrow from '@/assets/home/icons/arrow.svg'
import arrow26 from '@/assets/home/icons/arrow-26.svg'

/** Figma 16 · News & events: content cards; phones get the compact row variant. */
const { tx } = useLocalized()
const { to } = useDoor()
const images: Record<NewsCardId, string> = { radiation, lab, awareness }
</script>

<template>
  <section class="kh-container news" aria-labelledby="home-news">
    <h2 id="home-news" class="kh-title heading">{{ tx(newsCards.title) }}</h2>
    <RouterLink :to="to(newsCards.all.path)" class="all">
      {{ tx(newsCards.all.label) }}
      <img :src="arrow26" alt="" width="26" height="26" class="kh-flip" />
    </RouterLink>
    <ul class="list">
      <li v-for="item in newsCards.items" :key="item.id">
        <RouterLink :to="to(item.path)" class="card">
          <span class="media">
            <img :src="images[item.id]" alt="" width="280" height="145" loading="lazy" />
          </span>
          <span class="details">
            <span class="card-title">{{ tx(item.title) }}</span>
            <span class="kh-circle circle">
              <img :src="arrow" alt="" width="24" height="24" class="kh-flip" />
            </span>
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.news {
  display: grid;
  grid-template-areas:
    'heading'
    'list'
    'all';
  gap: 12px;
  padding-block: 0 28px;
}
.heading {
  grid-area: heading;
}
.all {
  grid-area: all;
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 8px;
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
  color: var(--color-kh-primary);
}
.all img {
  width: 18px;
  height: 18px;
}
.all:hover {
  text-decoration: underline;
}
.list {
  grid-area: list;
  display: grid;
  gap: 12px;
}

/* Phones: compact rows, as in the Figma mobile frame. */
.card {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 100%;
  padding: 10px;
  overflow: hidden;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-10);
  background: #fff;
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
.details {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.card-title {
  flex: 1;
  font-size: 1rem;
  line-height: 1.625rem;
  font-weight: 700;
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

@media (width >= 48rem) {
  .list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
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
    aspect-ratio: 280 / 145.6;
    border-radius: 0;
  }
  .details {
    padding: 18px 16px;
  }
  .card-title {
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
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
  .news {
    grid-template-columns: 1fr auto;
    grid-template-areas:
      'heading all'
      'list list';
    align-items: center;
    gap: 28px 24px;
    padding: 44px 48px;
  }
  .all {
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
  .all img {
    width: 26px;
    height: 26px;
  }
  .card-title {
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
}
</style>
