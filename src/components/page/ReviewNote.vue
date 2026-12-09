<script setup lang="ts">
import { useLocalized, type L10n } from '@/composables/useLocalized'

/** Medical pages say when they were last reviewed and who signs them off. */
defineProps<{ review: { date: string; owner: L10n } }>()
const { t, tx, date } = useLocalized()
</script>

<template>
  <div class="stone stone--alt review">
    <dl>
      <div>
        <dt class="engraved">{{ t('page.reviewed') }}</dt>
        <dd>{{ date(review.date.length === 7 ? `${review.date}-15` : review.date, { month: 'long', year: 'numeric' }) }}</dd>
      </div>
      <div>
        <dt class="engraved">{{ t('page.owner') }}</dt>
        <dd>{{ tx(review.owner) }}</dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.review {
  padding: 18px 22px;
}
dl {
  display: grid;
  gap: 12px;
}
dt {
  font-size: 13px;
  font-weight: 700;
}
dd {
  margin-top: 2px;
  font-weight: 600;
  color: var(--color-ink-900);
}
</style>
