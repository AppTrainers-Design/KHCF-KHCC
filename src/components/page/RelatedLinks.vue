<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { titleOf } from '@/data/pages'

/** Onward links in the aside: only to pages that exist, each named by its own title. */
const props = defineProps<{ paths: string[] }>()
const { t, tx, isAr } = useLocalized()
const { to } = useDoor()
const links = computed(() =>
  props.paths.flatMap((path) => {
    const title = titleOf(path)
    return title ? [{ path, title }] : []
  }),
)
</script>

<template>
  <nav v-if="links.length" class="stone stone--alt related" :aria-label="t('page.related')">
    <h2 class="engraved text-[13px] font-bold">{{ t('page.related') }}</h2>
    <ul>
      <li v-for="l in links" :key="l.path">
        <RouterLink :to="to(l.path)">
          <span>{{ tx(l.title) }}</span>
          <component :is="isAr ? ArrowLeft : ArrowRight" :size="16" aria-hidden="true" />
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.related {
  padding: 20px 22px 10px;
}
ul {
  margin-top: 8px;
}
li + li {
  border-top: 1px solid var(--color-stone-400);
}
a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 48px;
  font-weight: 600;
  color: var(--color-brand-700);
}
a:hover span {
  text-decoration: underline;
  text-decoration-color: rgb(4 95 135 / 0.35);
}
</style>
