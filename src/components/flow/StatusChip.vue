<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import type { TxStatus } from '@/stores/useTransactions'

/** A transaction's state in words and colour: only "confirmed" ever reads as done. */
defineProps<{ status: TxStatus }>()
const { t } = useLocalized()
</script>

<template>
  <span class="chip" :class="status">{{ t(`tx.status.${status}`) }}</span>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 700;
  white-space: nowrap;
}
.initiated {
  background: var(--color-kh-sky);
  color: var(--color-kh-primary);
}
.pending {
  background: var(--color-warn-100);
  color: var(--color-warn-800);
}
.confirmed {
  background: var(--color-ok-100);
  color: var(--color-ok-700);
}
.failed,
.reversed {
  background: var(--color-err-100);
  color: var(--color-err-700);
}
</style>
