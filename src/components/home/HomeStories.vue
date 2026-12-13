<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { stories } from '@/data/landing'
import story from '@/assets/home/story.png'
import arrow from '@/assets/home/icons/arrow-28.svg'

/**
 * Figma 12 · Survivor stories. The carousel steps through `stories.items`; the design file has a
 * single story so far, so both arrows stay disabled until a second one is added.
 */
const { tx } = useLocalized()
const { to } = useDoor()
const images: Record<string, string> = { garden: story }
const index = ref(0)
const current = computed(() => stories.items[index.value])
const count = stories.items.length
</script>

<template>
  <section class="stories" aria-labelledby="home-stories" aria-roledescription="carousel">
    <div class="copy">
      <h2 id="home-stories" class="title">{{ tx(stories.title) }}</h2>
      <p class="text">{{ tx(stories.text) }}</p>
      <div class="controls">
        <button
          type="button"
          class="kh-circle control prev"
          :disabled="index === 0"
          :aria-label="tx(stories.previous)"
          @click="index--"
        >
          <img :src="arrow" alt="" width="28" height="28" />
        </button>
        <button
          type="button"
          class="kh-circle control next"
          :disabled="index >= count - 1"
          :aria-label="tx(stories.next)"
          @click="index++"
        >
          <img :src="arrow" alt="" width="28" height="28" />
        </button>
      </div>
    </div>
    <RouterLink :to="to(current.path)" class="media" :aria-label="tx(current.label)">
      <img :src="images[current.id]" alt="" width="577" height="197" loading="lazy" />
    </RouterLink>
  </section>
</template>

<style scoped>
.stories {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 28px 16px;
}
.copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
.title {
  font-size: 1.5rem;
  line-height: 2.25rem;
  font-weight: 700;
}
.text {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 500;
  color: var(--color-kh-body);
  color: var(--color-kh-body);
}
.controls {
  display: flex;
  gap: 16px;
}
.control {
  width: 44px;
  height: 44px;
}
.control img {
  width: 24px;
  height: 24px;
}
.control:not(:disabled):hover {
  border-color: var(--color-kh-primary);
}
.control:disabled {
  cursor: default;
  opacity: 0.45;
}
/* The arrows point the way the stories move: back is right in Arabic, left in English. */
.prev img:dir(rtl),
.next img:dir(ltr) {
  transform: scaleX(-1);
}
.media {
  display: block;
  aspect-ratio: 358 / 132;
  overflow: hidden;
  border-radius: var(--radius-kh-16);
}
.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s var(--ease-out);
}
.media:hover img {
  transform: scale(1.02);
}

@media (width >= 64rem) {
  .stories {
    flex-direction: row;
    align-items: center;
    gap: 48px;
    padding: 40px 52px;
  }
  .copy {
    flex: 1 1 0;
    min-width: 0;
    max-width: 386px;
    gap: 20px;
  }
  .title {
    font-size: var(--text-kh-metric);
    line-height: var(--text-kh-metric--line-height);
  }
  .text {
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
    font-weight: 700;
    color: var(--color-kh-ink);
  }
  .control {
    width: 54px;
    height: 54px;
  }
  .control img {
    width: 28px;
    height: 28px;
  }
  .media {
    flex: 1 1 0;
    min-width: 0;
    aspect-ratio: 902 / 315.7;
  }
}
</style>
