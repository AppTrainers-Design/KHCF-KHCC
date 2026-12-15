<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { stories, storyGallery as gallery } from '@/data/khStories'
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'

/** Figma 63 · قصص التعافي (65:1547): the three stories of hope. */
const { to } = useDoor()
const { tx } = useLocalized()
useTitle(() => tx(gallery.title))
</script>

<template>
  <div class="kh kh-main-page stories-page">
    <KhBreadcrumbs class="crumbs" :current="gallery.title" :parents="[gallery.crumb]" />
    <section class="band" aria-labelledby="stories-title">
      <div class="kh-main-container">
        <h1 id="stories-title" class="title">{{ tx(gallery.title) }}</h1>
        <p class="lede">{{ tx(gallery.lede) }}</p>
        <ul class="cards">
          <li v-for="story in stories" :key="story.id" class="card">
            <img :src="story.photo" alt="" width="422" height="242" loading="lazy" />
            <div class="card-body">
              <p class="category">{{ tx(story.category) }}</p>
              <h2 class="card-title">
                <RouterLink :to="to(`stories/${story.id}`)" class="card-link">{{ tx(story.title) }}</RouterLink>
              </h2>
              <p class="summary">{{ tx(story.summary) }}</p>
              <span class="read" aria-hidden="true">{{ tx(gallery.read) }} <ArrowLeft class="kh-flip" :size="18" /></span>
            </div>
          </li>
        </ul>
        <p class="note">{{ tx(gallery.note) }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.stories-page {
  background: #fff;
}
.crumbs {
  display: none;
}
.band {
  background: var(--color-kh-fog);
  padding-block: 28px 32px;
}
.title {
  font-size: var(--text-kh-section);
  line-height: var(--text-kh-section--line-height);
  font-weight: 800;
}
.lede {
  margin-block-start: 6px;
  color: var(--color-kh-body);
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
}
.cards {
  display: grid;
  gap: 16px;
  margin-block-start: 24px;
}
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 1px 2px rgb(16 30 56 / 0.04);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}
.card:hover {
  box-shadow: 0 12px 28px rgb(16 30 56 / 0.1);
  transform: translateY(-2px);
}
.card:focus-within {
  outline: 2px solid var(--color-kh-primary);
  outline-offset: 2px;
}
.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 20px 20px 24px;
}
.category {
  color: var(--color-kh-primary);
  font-size: var(--text-kh-small);
  font-weight: 700;
}
.card-title {
  margin-block-start: 8px;
  font-size: 1.375rem;
  line-height: 2rem;
  font-weight: 700;
}
/* the whole card is the link's hit area */
.card-link::after {
  content: '';
  position: absolute;
  inset: 0;
}
.card-link:focus-visible {
  outline: none;
}
.summary {
  margin-block-start: 8px;
  color: var(--color-kh-body);
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
}
.read {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-block-start: auto;
  padding-block-start: 28px;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-body);
  font-weight: 700;
}
.note {
  margin-block-start: 28px;
  color: var(--color-kh-muted);
  font-size: var(--text-kh-small);
}

@media (width >= 48rem) {
  .crumbs {
    display: flex;
  }
  .band {
    padding-block: 40px 36px;
  }
  .title {
    font-size: 2.5rem;
    line-height: 3.5rem;
  }
  .lede {
    font-size: var(--text-kh-lead);
    line-height: var(--text-kh-lead--line-height);
  }
  .cards {
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 20px;
    margin-block-start: 40px;
  }
  .card img {
    height: 242px;
  }
  .card-body {
    padding: 24px 22px 32px;
  }
  .card-title {
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
}

@media (width >= 64rem) {
  .cards {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
