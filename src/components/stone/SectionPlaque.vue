<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import type { Plaque } from '@/data/home'

/** A section's heading, carved into the first block of its course. */
defineProps<{ plaque: Plaque; headingId: string; wide?: boolean }>()
const { tx } = useLocalized()
</script>

<template>
  <div class="stone stone--pale section-plaque" :class="{ wide }">
    <h2 :id="headingId" class="font-display carved">{{ tx(plaque.title) }}</h2>
    <p class="mt-3 max-w-[46ch] text-[16px] leading-8 text-ink-700">{{ tx(plaque.text) }}</p>
    <slot />
  </div>
</template>

<style scoped>
.section-plaque {
  display: flex;
  flex-direction: column;
  padding: clamp(24px, 3vw, 36px);
}
/* Laid across a full course: the heading on one side, its line on the other. */
@media (width >= 64rem) {
  .wide {
    display: grid;
    grid-template-columns: auto minmax(0, 46ch);
    justify-content: space-between;
    align-items: end;
    column-gap: 48px;
  }
  .wide p {
    margin-top: 0;
  }
}
h2 {
  font-size: clamp(1.9rem, 3.1vw, 2.6rem);
  font-weight: 700;
  line-height: 1.2;
}
</style>
