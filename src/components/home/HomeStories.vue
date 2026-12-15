<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { hopeStories, type HopeId } from '@/data/landing'
import school from '@/assets/home/campaign-school.png'
import family from '@/assets/home/donation-giving.png'
import volunteer from '@/assets/home/siwar-volunteers.png'

/**
 * Figma 12 · Hope stories / Carousel: one illustrative story at a time, stepped with the previous and
 * next buttons. The design reuses the campaign, giving and SIWAR photographs for the three slides.
 */
const { tx } = useLocalized()
const { to } = useDoor()
const photos: Record<HopeId, string> = { school, family, volunteer }

const index = ref(0)
const count = hopeStories.items.length
const story = computed(() => hopeStories.items[index.value])
const two = (n: number) => String(n).padStart(2, '0')

function go(step: number) {
  index.value = (index.value + step + count) % count
}
</script>

<template>
  <section class="kh-container stories" aria-labelledby="home-stories" aria-roledescription="carousel">
    <h2 id="home-stories" class="visually-hidden">{{ tx(hopeStories.title) }}</h2>
    <div class="slide">
      <div class="preview" aria-live="polite">
        <p class="eyebrow">
          {{ tx(hopeStories.title) }}<span class="slash" aria-hidden="true">/</span>{{ tx(hopeStories.kind) }}
        </p>
        <h3 class="story-title">{{ tx(story.title) }}</h3>
        <p class="story-text">{{ tx(story.text) }}</p>
        <div class="links">
          <RouterLink :to="to(story.path)" class="kh-btn kh-btn--primary read">{{ tx(hopeStories.read) }}</RouterLink>
          <RouterLink :to="to(hopeStories.all.path)" class="all">{{ tx(hopeStories.all.label) }}</RouterLink>
        </div>
        <div class="controls">
          <button type="button" class="step" :aria-label="tx(hopeStories.previous)" @click="go(-1)">
            <span class="kh-flip" aria-hidden="true">→</span>
          </button>
          <p class="count">{{ two(index + 1) }}<span class="slash" aria-hidden="true">/</span>{{ two(count) }}</p>
          <button type="button" class="step" :aria-label="tx(hopeStories.next)" @click="go(1)">
            <span class="kh-flip" aria-hidden="true">←</span>
          </button>
        </div>
      </div>
      <RouterLink :to="to(story.path)" class="media" tabindex="-1" aria-hidden="true">
        <img :key="story.id" :src="photos[story.id]" alt="" loading="lazy" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
/* Phones: the photograph on top of the story (390 frame: 26 × 20 around a 350 card). */
.stories {
  padding-block: 26px;
}
.slide {
  display: flex;
  flex-direction: column-reverse;
  overflow: hidden;
  border-radius: var(--radius-kh-20);
  background: var(--color-kh-fog);
}
.media {
  position: relative;
  display: block;
  aspect-ratio: 350 / 195;
}
.media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.preview {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 16px 18px;
}
.eyebrow {
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
  color: var(--color-kh-primary);
}
.slash {
  margin-inline: 0.6em;
}
.story-title {
  font-size: var(--text-kh-heading-small);
  line-height: var(--text-kh-heading-small--line-height);
  font-weight: 700;
}
.story-text {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 500;
  color: var(--color-kh-body);
}
.links {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-block: 4px;
}
.read {
  min-width: 164px;
  min-height: 56px;
  font-size: var(--text-kh-heading-compact);
  line-height: var(--text-kh-heading-compact--line-height);
}
.all {
  padding-block: 10px;
  font-size: var(--text-kh-action);
  line-height: var(--text-kh-action--line-height);
  font-weight: 700;
  color: var(--color-kh-primary);
}
.all:hover {
  text-decoration: underline;
}
.controls {
  display: flex;
  align-items: center;
  gap: 12px;
}
.step {
  display: grid;
  place-items: center;
  width: 46px;
  height: 44px;
  border-radius: 23px;
  background: #fff;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-title);
  line-height: var(--text-kh-title--line-height);
  font-weight: 700;
}
.step:hover {
  background: var(--color-kh-sky);
}
.count {
  width: 84px;
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
  text-align: center;
  color: var(--color-kh-muted);
}

@media (width < 48rem) {
  .stories {
    padding-inline: 20px;
  }
}

/* Desktop: a 1304 × 310 slide, the story beside a 680px photograph (40 × 68 around it). */
@media (width >= 48rem) {
  .stories {
    padding-block: 40px;
  }
  /* Grid tracks, so the padding counts inside the 624 / 680 split as it does in Figma. */
  .slide {
    display: grid;
    grid-template-columns: minmax(0, 624fr) minmax(0, 680fr);
    align-items: center;
  }
  .media {
    align-self: stretch;
    min-height: 310px;
    aspect-ratio: auto;
  }
  .preview {
    gap: 12px;
    padding: 20px 40px;
  }
  .story-title {
    font-size: var(--text-kh-section);
    line-height: var(--text-kh-section--line-height);
  }
  .story-text {
    font-size: var(--text-kh-intro);
    line-height: var(--text-kh-intro--line-height);
  }
  .links {
    gap: 22px;
  }
  .read {
    min-width: 154px;
    min-height: 48px;
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
}
@media (width >= 80rem) {
  .stories {
    padding-inline: 68px;
  }
}

@media (48rem <= width < 64rem) {
  .preview { padding: 18px; }
  .story-title { font-size: 1.5rem; line-height: 1.5; }
  .story-text { font-size: 1rem; line-height: 1.6; }
  .links { gap: 12px; flex-wrap: wrap; }
}
</style>
