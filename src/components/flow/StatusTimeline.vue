<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import type { Transaction } from '@/stores/useTransactions'
import StatusChip from './StatusChip.vue'

/** The transaction's append-only history: every step, who made it, and when. */
defineProps<{ tx: Pick<Transaction, 'history'> }>()
const { t, tx: localize, locale, l } = useLocalized()
const time = (iso: string) =>
  new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-JO-u-nu-latn' : 'en-JO', {
    timeZone: 'Asia/Amman', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).format(new Date(iso))
</script>

<template>
  <ol class="timeline" :aria-label="t('tx.history')">
    <li v-for="(h, i) in tx.history" :key="i">
      <StatusChip :status="h.status" />
      <div class="min-w-0">
        <p class="note" dir="auto">{{ typeof h.note === 'string' ? h.note : localize(h.note) }}</p>
        <p class="meta">{{ time(h.at) }} · <bdi>{{ h.by === 'web' ? l('الموقع', 'Website') : h.by }}</bdi></p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.timeline {
  border-inline-start: 2px solid var(--color-stone-400);
  margin-inline-start: 6px;
}
li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 8px 0 8px 0;
  padding-inline-start: 16px;
  position: relative;
}
li::before {
  content: '';
  position: absolute;
  inset-inline-start: -7px;
  top: 16px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-stone-50);
  box-shadow: inset 0 0 0 2px var(--color-stone-600);
}
.note {
  font-weight: 600;
  font-size: 14.5px;
  text-align: start;
  unicode-bidi: plaintext;
}
.meta {
  font-size: 13px;
  color: var(--color-ink-700);
  text-align: start;
  unicode-bidi: plaintext;
}
</style>
