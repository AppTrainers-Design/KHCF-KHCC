<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { journey, type JourneyId } from '@/data/landing'
import documents from '@/assets/home/icons/documents.svg'
import upload from '@/assets/home/icons/upload-request.svg'
import track from '@/assets/home/icons/track-request.svg'
import visit from '@/assets/home/icons/plan-visit.svg'
import connector from '@/assets/home/icons/journey-connector.svg'
import arrow from '@/assets/home/icons/arrow-white.svg'

/** Figma 08 · Treatment journey: four steps on a dashed line, then the one action that starts it. */
const { tx } = useLocalized()
const { to } = useDoor()
const icons: Record<JourneyId, string> = { documents, upload, track, visit }
</script>

<template>
  <section class="kh-container section" aria-labelledby="home-journey">
    <div class="kh-heading">
      <p class="kh-tag">{{ tx(journey.tag) }}</p>
      <h2 id="home-journey" class="kh-title">{{ tx(journey.title) }}</h2>
    </div>
    <div class="steps-wrap">
      <img :src="connector" alt="" width="996" height="2" class="connector" />
      <ol class="steps">
        <li v-for="step in journey.steps" :key="step.id" class="step">
          <span class="symbol">
            <img :src="icons[step.id]" alt="" width="75" height="75" />
          </span>
          <span class="details">
            <span class="step-title">{{ tx(step.title) }}</span>
            <span class="step-text">{{ tx(step.text) }}</span>
          </span>
        </li>
      </ol>
    </div>
    <div class="start">
      <RouterLink :to="to(journey.start.path)" class="kh-btn kh-btn--primary start-btn">
        {{ tx(journey.start.label) }}
        <img :src="arrow" alt="" width="30" height="30" class="kh-flip start-arrow" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-block: 28px;
}

.steps-wrap {
  position: relative;
}
/* Phones: a vertical path, the dashed line running through the symbols. */
.steps {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.steps::before {
  content: '';
  position: absolute;
  inset-inline-start: 31px;
  top: 32px;
  bottom: 32px;
  border-inline-start: 2px dashed rgb(7 93 187 / 0.65);
}
.connector {
  display: none;
}
.step {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
}
.symbol {
  display: grid;
  flex: none;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 99px;
  background: var(--color-kh-sky);
}
.symbol img {
  width: 36px;
  height: 36px;
}
.details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.step-title {
  font-size: 1.125rem;
  line-height: 1.75rem;
  font-weight: 700;
}
.step-text {
  font-size: 0.875rem;
  line-height: 1.375rem;
  font-weight: 500;
  color: var(--color-kh-body);
}
.start {
  display: flex;
  justify-content: center;
}
.start-btn {
  position: relative;
  width: 240px;
  min-height: 50px;
  padding-inline-end: 42px;
  font-size: 1.125rem;
}
.start-arrow {
  position: absolute;
  inset-inline-end: 24px;
  top: 50%;
  width: 22px;
  height: 22px;
  margin-top: -11px;
}

@media (width >= 48rem) {
  .section {
    gap: 24px;
    padding-block: 40px;
  }
  .steps {
    flex-direction: row;
    gap: 24px;
  }
  .steps::before {
    display: none;
  }
  /* Journey / dashed connector: from the first symbol's centre to the last one's. */
  .connector {
    position: absolute;
    display: block;
    inset-inline: 12.5%;
    top: 47px;
    width: 75%;
    height: 2px;
    max-width: none;
  }
  .step {
    flex: 1 1 0;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
  }
  .symbol {
    width: 96px;
    height: 96px;
  }
  .symbol img {
    width: 50px;
    height: 50px;
  }
  .details {
    align-items: center;
    gap: 4px;
    text-align: center;
  }
  .step-title {
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
  .step-text {
    max-width: 245px;
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .start-btn {
    width: 218px;
    min-height: 48px;
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .start-arrow {
    inset-inline-end: 18px;
    width: 20px;
    height: 20px;
    margin-top: -10px;
  }
}

@media (48rem <= width < 64rem) {
  .steps { gap: 12px; }
  .step-title { font-size: 1.125rem; line-height: 1.6; }
  .step-text { font-size: 1rem; line-height: 1.5; }
}
</style>
