<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { prevention, type PreventionId } from '@/data/landing'
import ribbon from '@/assets/home/prevention-ribbon.png'
import periodic from '@/assets/home/prevention-periodic.png'
import walk from '@/assets/home/prevention-walk.png'
import arrow from '@/assets/home/icons/arrow.svg'
import arrow26 from '@/assets/home/icons/arrow-26.svg'

/** Figma 13 · Prevention / JBCP: early detection; phones get the compact row variant. */
const { tx } = useLocalized()
const { to } = useDoor()
const images: Record<PreventionId, string> = { ribbon, periodic, walk }
</script>

<template>
  <section class="kh-container prevention" aria-labelledby="home-prevention">
    <div class="kh-heading heading">
      <p class="kh-tag">{{ tx(prevention.tag) }}</p>
      <h2 id="home-prevention" class="kh-title">{{ tx(prevention.title) }}</h2>
    </div>
    <RouterLink :to="to(prevention.more.path)" class="more">
      {{ tx(prevention.more.label) }}
      <img :src="arrow26" alt="" width="26" height="26" class="kh-flip" />
    </RouterLink>
    <ul class="list">
      <li v-for="item in prevention.items" :key="item.id">
        <RouterLink :to="to(item.path)" class="card">
          <span class="media">
            <img :src="images[item.id]" alt="" width="283" height="192" loading="lazy" />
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
.prevention {
  display: grid;
  grid-template-areas:
    'heading'
    'list'
    'more';
  gap: 12px;
  padding-block: 28px;
}
.heading {
  grid-area: heading;
}
.more {
  grid-area: more;
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 8px;
  font-size: 0.9375rem;
  line-height: 1.5rem;
  font-weight: 700;
  color: var(--color-kh-primary);
}
.more img {
  width: 20px;
  height: 20px;
}
.more:hover {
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
    aspect-ratio: 328 / 216.48;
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
  .prevention {
    grid-template-columns: 1fr auto;
    grid-template-areas:
      'heading more'
      'list list';
    align-items: end;
    gap: 28px 16px;
    padding: 44px 48px;
  }
  .more {
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
  .more img {
    width: 26px;
    height: 26px;
  }
  .card-title {
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
}
</style>
