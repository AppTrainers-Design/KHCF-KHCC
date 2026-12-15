<script setup lang="ts">
import { useLocalized, type L10n } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { campaignCards, type CampaignId } from '@/data/landing'
import fund from '@/assets/home/campaign-fund.png'
import gaza from '@/assets/home/campaign-gaza.png'
import school from '@/assets/home/campaign-school.png'
import arrow from '@/assets/home/icons/arrow.svg'
import arrow26 from '@/assets/home/icons/arrow-26.svg'

/** Figma 10 · Campaigns / Sample progress. */
withDefaults(defineProps<{
  title?: L10n
  items?: typeof campaignCards.items
  mainPage?: boolean
  allLabel?: L10n
}>(), {
  title: () => campaignCards.title,
  items: () => campaignCards.items,
})
const { tx, pct } = useLocalized()
const { to } = useDoor()
const images: Record<CampaignId, string> = { fund, gaza, school }
</script>

<template>
  <section class="campaigns" :class="mainPage ? 'kh-main-container' : 'kh-container'" aria-labelledby="home-campaigns">
    <h2 id="home-campaigns" class="kh-title heading">{{ tx(title) }}</h2>
    <RouterLink :to="to(campaignCards.all.path)" class="all">
      {{ tx(allLabel ?? campaignCards.all.label) }}
      <img :src="arrow26" alt="" width="26" height="26" class="kh-flip" />
    </RouterLink>
    <ul class="list">
      <li v-for="item in items" :key="item.id">
        <RouterLink :to="to(item.path)" class="card">
          <span class="media">
            <img :src="images[item.id]" alt="" width="276" height="169" loading="lazy" />
          </span>
          <span class="details">
            <span class="card-title">{{ tx(item.title) }}</span>
            <span class="progress" role="img" :aria-label="`${pct(item.progress)} ${tx(campaignCards.progress)}`">
              <span class="fill" :style="{ width: `${item.progress}%` }" />
            </span>
            <span class="cta-row">
              <span class="link-text">{{ tx(campaignCards.details) }}</span>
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
.campaigns {
  display: grid;
  grid-template-areas:
    'heading'
    'list'
    'all';
  gap: 12px;
  padding-block: 28px;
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
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-16);
  background: #fff;
  box-shadow: var(--shadow-kh-lift);
}
.media {
  aspect-ratio: 328 / 200.736;
}
.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.details {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
}
.card-title {
  font-size: 1.25rem;
  line-height: 2rem;
  font-weight: 700;
}
/* Progress • example only: the filled share grows from the start edge. */
.progress {
  display: block;
  height: 12px;
  overflow: hidden;
  border-radius: var(--radius-kh-8);
  background: #dfe6f1;
}
.fill {
  display: block;
  height: 100%;
  background: var(--color-kh-primary);
}
.cta-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.link-text {
  flex: 1;
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
  color: var(--color-kh-primary);
}
.circle {
  width: 36px;
  height: 36px;
}
.circle img {
  width: 21px;
  height: 21px;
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
}
@media (width >= 64rem) {
  .campaigns {
    grid-template-columns: 1fr auto;
    grid-template-areas:
      'heading all'
      'list list';
    align-items: center;
    gap: 28px 24px;
    padding: 44px 48px;
  }
  .campaigns.kh-main-container { padding: 46px var(--kh-main-gutter); }
  .campaigns.kh-main-container .list { gap: 24px; }
  .campaigns.kh-main-container .card { min-height: 381px; }
  .campaigns.kh-main-container .media { position: relative; aspect-ratio: 415 / 202; }
  .campaigns.kh-main-container .media img { position: absolute; inset: 0; }
  .campaigns.kh-main-container .details { flex: 1; }
  .campaigns.kh-main-container .cta-row { margin-block-start: auto; }
  .all {
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .all img {
    width: 26px;
    height: 26px;
  }
  .card-title {
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
}
</style>
