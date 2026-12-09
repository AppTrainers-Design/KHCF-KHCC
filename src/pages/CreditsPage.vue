<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { photos } from '@/data/photos'
import PageHero from '@/components/page/PageHero.vue'

/** Where every photograph, typeface and icon comes from, with its licence. */
const { t, tx } = useLocalized()
useTitle(() => t('credits.title'))
const title = { ar: 'مصادر الصور', en: 'Photo credits' }
const lede = {
  ar: 'الصور مؤقتة، وتُستبدل بصور المؤسسة والمركز المعتمدة. لكل صورة مصدرها ورخصتها.',
  en: 'The photographs are interim and will be replaced by approved institutional photography. Each one keeps its source and licence.',
}
</script>

<template>
  <PageHero :title="title" :lede="lede" />
  <section class="container-page body">
    <div class="stone stone--pale sheet">
      <h2 class="text-[1.4rem] font-bold">{{ t('credits.photos') }}</h2>
      <ul class="rows">
        <li v-for="(p, key) in photos" :key="key">
          <span class="font-semibold">{{ tx(p.alt) }}</span>
          <span class="text-ink-700">
            <a :href="p.source" target="_blank" rel="noopener" class="link" dir="ltr">{{ p.author }}</a>
            ·
            <a :href="p.licenseUrl" target="_blank" rel="noopener" class="link" dir="ltr">{{ p.license }}</a>
          </span>
        </li>
      </ul>
      <h2 class="mt-8 text-[1.4rem] font-bold">{{ t('credits.type') }}</h2>
      <ul class="rows">
        <li><span class="font-semibold" dir="ltr">Readex Pro · Reem Kufi</span><span class="text-ink-700" dir="ltr">SIL Open Font License 1.1</span></li>
        <li><span class="font-semibold" dir="ltr">Lucide</span><span class="text-ink-700" dir="ltr">ISC License</span></li>
      </ul>
      <p class="mt-6 max-w-[66ch] text-[15px] leading-7 text-ink-700">{{ t('credits.logo') }}</p>
    </div>
  </section>
</template>

<style scoped>
.body {
  margin-top: clamp(32px, 5vw, 56px);
}
.sheet {
  padding: clamp(24px, 3.4vw, 44px);
}
.rows {
  margin-top: 12px;
  border-top: 1px solid var(--color-stone-300);
}
.rows li {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 20px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-stone-300);
}
</style>
