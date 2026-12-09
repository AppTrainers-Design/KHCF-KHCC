<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { news, newsById } from '@/data/news'
import PageHero from '@/components/page/PageHero.vue'
import RelatedLinks from '@/components/page/RelatedLinks.vue'
import ComingSoon from './ComingSoon.vue'

/** One news item: the story on a pale plaque, the next items beside it. */
const route = useRoute()
const { t, tx, date } = useLocalized()
const item = computed(() => newsById(String(route.params.id)))
const others = computed(() => news.filter((n) => n.id !== item.value?.id).slice(0, 3).map((n) => n.path))
useTitle(() => (item.value ? tx(item.value.title) : t('soon.title')))
</script>

<template>
  <ComingSoon v-if="!item" />
  <template v-else>
    <PageHero :title="item.title" :lede="item.lede">
      <p class="meta engraved">
        <time :datetime="item.date">{{ date(item.date, { day: 'numeric', month: 'long', year: 'numeric' }) }}</time>
        <span aria-hidden="true">·</span>
        <span>{{ tx(item.kind) }}</span>
      </p>
    </PageHero>
    <section class="container-page body">
      <div class="courses">
        <article class="stone stone--pale story">
          <p v-for="(p, i) in item.body" :key="i" class="text-[16.5px] leading-8 text-ink-700">{{ tx(p) }}</p>
        </article>
        <aside class="aside">
          <RelatedLinks :paths="['news', ...others]" />
        </aside>
      </div>
    </section>
  </template>
</template>

<style scoped>
.meta {
  display: flex;
  gap: 8px;
  margin-top: 14px;
  font-size: 14px;
  font-weight: 600;
}
.body {
  margin-top: clamp(32px, 5vw, 56px);
}
.courses {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
}
.story,
.aside {
  grid-column: 1 / -1;
}
@media (width >= 64rem) {
  .story {
    grid-column: span 8;
  }
  .aside {
    grid-column: span 4;
  }
}
.story {
  padding: clamp(24px, 3.4vw, 44px);
}
.story p {
  max-width: 66ch;
}
.story p + p {
  margin-top: 14px;
}
</style>
