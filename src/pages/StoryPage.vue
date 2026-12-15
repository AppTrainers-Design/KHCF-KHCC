<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft } from 'lucide-vue-next'
import { useRoute } from 'vue-router'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { storyById, storyGallery as gallery } from '@/data/khStories'
import { khTarget } from '@/data/khPages'
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'
import ComingSoon from './ComingSoon.vue'

/** Figma 64, 101 and 102 · a story of hope: cover, reading column, pull quote and the way on. */
const route = useRoute()
const { to } = useDoor()
const { tx } = useLocalized()
const story = computed(() => storyById(String(route.params.slug)))
const next = computed(() => story.value && storyById(story.value.next))
useTitle(() => story.value && tx(story.value.title))
</script>

<template>
  <article v-if="story" :key="story.id" class="kh kh-main-page story-page">
    <KhBreadcrumbs class="crumbs" :current="story.title" :parents="[{ label: gallery.title, path: 'stories' }]" />
    <header class="cover">
      <div class="kh-main-container cover-grid">
        <img class="cover-photo" :src="story.photo" alt="" width="604" height="322" />
        <div class="cover-copy">
          <p class="kicker"><span>{{ tx(story.category) }}</span><span aria-hidden="true">/</span><span>{{ tx(gallery.kind) }}</span></p>
          <h1 class="title">{{ tx(story.title) }}</h1>
          <p class="dek">{{ tx(story.summary) }}</p>
        </div>
      </div>
    </header>

    <div class="kh-main-container">
      <div class="reading">
        <p v-for="(para, i) in story.before" :key="`b${i}`" class="para">{{ tx(para) }}</p>
        <blockquote class="quote"><p>{{ tx(story.quote) }}</p></blockquote>
        <p v-for="(para, i) in story.after" :key="`a${i}`" class="para">{{ tx(para) }}</p>
        <RouterLink :to="to(khTarget(story.related.to) ?? '')" class="kh-btn kh-btn--primary related">{{ tx(story.related.label) }}</RouterLink>
        <nav class="way-on" :aria-label="tx(gallery.title)">
          <RouterLink :to="to('stories')" class="way-link">{{ tx(gallery.all) }}</RouterLink>
          <RouterLink v-if="next" :to="to(`stories/${next.id}`)" class="way-link" :aria-label="`${tx(gallery.nextLabel)}: ${tx(next.title)}`">
            {{ tx(gallery.nextLabel) }} <ArrowLeft class="kh-flip" :size="18" aria-hidden="true" />
          </RouterLink>
        </nav>
      </div>
    </div>
  </article>
  <ComingSoon v-else />
</template>

<style scoped>
.story-page {
  background: #fff;
}
.crumbs {
  display: none;
}
.cover {
  background: var(--color-kh-fog);
}
.cover-grid {
  display: grid;
  gap: 20px;
  padding-block: 20px 28px;
}
.cover-photo {
  width: 100%;
  aspect-ratio: 604 / 322;
  border-radius: 16px;
  object-fit: cover;
}
.kicker {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-small);
  font-weight: 700;
}
.title {
  margin-block-start: 10px;
  font-size: var(--text-kh-section);
  line-height: var(--text-kh-section--line-height);
  font-weight: 800;
}
.dek {
  margin-block-start: 8px;
  color: var(--color-kh-body);
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
}
.reading {
  max-width: 852px;
  margin-inline: auto;
  padding-block: 28px 40px;
}
.para {
  color: var(--color-kh-body);
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
}
.para + .para {
  margin-block-start: 18px;
}
.quote {
  margin-block: 24px;
  padding: 20px 20px;
  border-radius: 14px;
  background: var(--color-kh-fog);
}
.quote p {
  padding-inline-start: 18px;
  border-inline-start: 4px solid #ffca44;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-title);
  line-height: var(--text-kh-title--line-height);
  font-weight: 700;
}
.related {
  display: flex;
  width: 100%;
  min-height: 56px;
  margin-block-start: 28px;
  font-size: var(--text-kh-title);
}
.way-on {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-block-start: 26px;
  padding-block-start: 26px;
  border-block-start: 1px solid var(--color-kh-line);
}
.way-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-body);
  font-weight: 700;
}
.way-link:hover {
  text-decoration: underline;
}

@media (width >= 48rem) {
  .crumbs {
    display: flex;
  }
  .cover-grid {
    padding-block: 36px;
  }
  .title {
    font-size: 2.5rem;
    line-height: 3.5rem;
  }
  .dek {
    font-size: var(--text-kh-lead);
    line-height: var(--text-kh-lead--line-height);
  }
  .reading {
    padding-block: 36px 56px;
  }
  .para {
    font-size: var(--text-kh-lead);
    line-height: 2rem;
  }
  .quote {
    padding: 16px 40px;
  }
  .quote p {
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
  .related {
    display: inline-flex;
    width: auto;
    min-width: 350px;
  }
}

@media (width >= 64rem) {
  .cover-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 604px);
    align-items: center;
    gap: 72px;
  }
  .cover-photo {
    grid-column: 2;
    grid-row: 1;
  }
  .cover-copy {
    grid-column: 1;
    grid-row: 1;
  }
}
</style>
