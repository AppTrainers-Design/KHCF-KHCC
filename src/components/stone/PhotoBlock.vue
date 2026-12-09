<script setup lang="ts">
import { computed } from 'vue'
import { useLocalized } from '@/composables/useLocalized'
import { photos, type PhotoKey } from '@/data/photos'

/** A photograph set into the wall like a block, with its credit cut into the frame. */
const props = defineProps<{ photo: PhotoKey; sizes: string; eager?: boolean; position?: string }>()
const { tx, t } = useLocalized()
const p = computed(() => photos[props.photo])
const base = import.meta.env.BASE_URL
const srcset = computed(() => p.value.widths.map((w) => `${base}images/${p.value.file}-${w}.webp ${w}w`).join(', '))
const src = computed(() => `${base}images/${p.value.file}-${p.value.widths[0]}.webp`)
</script>

<template>
  <figure class="photo-block">
    <img
      :src="src"
      :srcset="srcset"
      :sizes="sizes"
      :alt="tx(p.alt)"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      :style="{ objectPosition: position ?? 'center' }"
    />
    <figcaption>
      <span>{{ t('home.photo') }}:</span>
      <a :href="p.source" target="_blank" rel="noopener" dir="ltr">{{ p.author }} · {{ p.license }}</a>
    </figcaption>
  </figure>
</template>

<style scoped>
.photo-block {
  position: relative;
  margin: 0;
  overflow: hidden;
  border-radius: 2px;
  background: var(--color-stone-300);
  box-shadow:
    inset 0 0 0 1px rgb(92 74 46 / 0.25),
    var(--shadow-block);
}
img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
figcaption {
  position: absolute;
  inset-inline-end: 0;
  bottom: 0;
  display: flex;
  gap: 4px;
  padding: 4px 8px;
  background: rgb(5 31 47 / 0.72);
  color: #fff;
  font-size: 11px;
  line-height: 1.4;
}
figcaption a {
  text-decoration: underline;
  text-decoration-color: rgb(255 255 255 / 0.4);
}
</style>
