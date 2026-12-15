<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized, type L10n } from '@/composables/useLocalized'

defineProps<{ current: L10n; parents?: { label: L10n; path: string }[] }>()
const { to } = useDoor()
const { l, tx } = useLocalized()
</script>

<template>
  <nav class="kh-main-container breadcrumbs" :aria-label="l('مسار التنقّل', 'Breadcrumb')">
    <ol>
      <li><RouterLink :to="to('')">{{ l('الرئيسية', 'Home') }}</RouterLink></li>
      <li v-for="parent in parents" :key="parent.path">
        <ChevronLeft class="kh-flip" :size="17" aria-hidden="true" />
        <RouterLink :to="to(parent.path)">{{ tx(parent.label) }}</RouterLink>
      </li>
      <li>
        <ChevronLeft class="kh-flip" :size="17" aria-hidden="true" />
        <span aria-current="page">{{ tx(current) }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumbs {
  display: flex;
  align-items: center;
  min-height: 64px;
  padding-block: 12px;
  color: var(--color-kh-muted);
  font-size: var(--text-kh-body);
}

ol,
li {
  display: flex;
  align-items: center;
  gap: 10px;
}

ol {
  flex-wrap: wrap;
}

svg {
  flex: none;
}

a {
  color: var(--color-kh-primary);
  font-weight: 700;
}

a:hover {
  text-decoration: underline;
}
</style>
