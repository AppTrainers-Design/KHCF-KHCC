<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useUi } from '@/stores/useUi'
import { useApiLog } from '@/services/api'

/** Fixed honesty strip: this is a demo, and which of the two entry domains the visitor came in on. */
const { t } = useLocalized()
const { domain, to } = useDoor()
const { apiLogOpen } = useUi()
const { log } = useApiLog()
</script>

<template>
  <div class="ribbon">
    <div class="container-page row">
      <p class="msg">
        <span class="demo-entry">
          <strong class="font-semibold text-white">{{ t('ribbon.label') }}</strong>
          <span aria-hidden="true"> · </span>
          <RouterLink :to="to('admin')" class="admin-link">{{ t('footer.admin') }}</RouterLink>
        </span>
        <span class="long"><span aria-hidden="true"> · </span>{{ t('ribbon.text') }}</span>
        <span class="short"><span aria-hidden="true"> · </span>{{ t('ribbon.short') }}</span>
      </p>
      <p class="chip">
        <span class="visually-hidden">{{ t('ribbon.domain') }}: </span>
        <span dir="ltr">{{ domain }}</span>
      </p>
      <button type="button" class="guide api" :aria-expanded="apiLogOpen" aria-controls="api-log" @click="apiLogOpen = !apiLogOpen">
        {{ t('ribbon.api') }}<span v-if="log.length" class="count" dir="ltr">{{ log.length }}</span>
      </button>
      <RouterLink :to="to('guide')" class="guide">{{ t('ribbon.guide') }}</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.ribbon {
  background: var(--color-brand-950);
  color: var(--color-brand-100);
  font-size: 12.5px;
  line-height: 1.45;
}
.row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 34px;
  padding-block: 4px;
}
.msg {
  flex: 1;
  min-width: 0;
}
.demo-entry {
  white-space: nowrap;
}
.admin-link {
  display: inline-block;
  padding-block: 3px;
  color: #fff;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: rgb(255 255 255 / 0.55);
}
.admin-link:hover {
  text-decoration-color: currentColor;
}
.chip {
  padding: 1px 8px;
  border-radius: var(--radius-kh-8);
  background: rgb(210 234 244 / 0.14);
  color: #fff;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.guide {
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  font-weight: 600;
  color: #fff;
  text-decoration: underline;
  text-decoration-color: rgb(255 255 255 / 0.45);
}
.api {
  gap: 6px;
  white-space: nowrap;
}
.count {
  min-width: 20px;
  padding: 0 5px;
  border-radius: var(--radius-kh-8);
  background: var(--color-brand-100);
  color: var(--color-brand-950);
  font-size: 11.5px;
  text-align: center;
  text-decoration: none;
}
.ribbon :focus-visible {
  outline-color: var(--color-sun-400);
}
.short {
  display: none;
}
/* Narrow screens keep the honest statement, in its short form. */
@media (width < 52rem) {
  .long {
    display: none;
  }
  .short {
    display: inline;
  }
}
@media (width < 40rem) {
  .row {
    flex-wrap: wrap;
    gap: 2px 12px;
    padding-block: 6px;
  }
  .msg {
    flex-basis: 100%;
  }
}
</style>
