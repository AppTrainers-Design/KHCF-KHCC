<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAudit } from '@/stores/useAudit'
import { useLocalized } from '@/composables/useLocalized'

const { events } = useAudit()
const { l, locale } = useLocalized()
const filter = ref('')
const rows = computed(() => events.value.filter((entry) => [entry.actor, entry.action, entry.ref].some((part) => part.toLowerCase().includes(filter.value.trim().toLowerCase()))))
const date = (value: string) => new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-JO-u-nu-latn' : 'en-JO', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Amman' }).format(new Date(value))
</script>

<template>
  <section class="stone admin-panel">
    <form class="admin-fields max-w-lg" @submit.prevent>
      <div class="admin-wide">
        <label for="audit-filter">{{ l('ابحث بالحساب أو الإجراء أو المرجع', 'Find by account, action or reference') }}</label>
        <input id="audit-filter" v-model="filter" type="search" class="field" />
      </div>
    </form>
    <div class="admin-table"><table>
      <thead><tr><th scope="col">{{ l('الوقت', 'Time') }}</th><th scope="col">{{ l('صاحب الإجراء', 'Actor') }}</th><th scope="col">{{ l('الإجراء', 'Action') }}</th><th scope="col">{{ l('المرجع', 'Reference') }}</th><th scope="col">{{ l('التفاصيل', 'Details') }}</th></tr></thead>
      <tbody><tr v-for="entry in rows" :key="entry.id">
        <td>{{ date(entry.at) }}</td><td><bdi>{{ entry.actor }}</bdi></td><td><bdi>{{ entry.action }}</bdi></td><td><bdi>{{ entry.ref }}</bdi></td><td>{{ entry.detail || '—' }}</td>
      </tr></tbody>
    </table></div>
    <p v-if="!rows.length" class="mt-3">{{ l('بتظهر هون الإجراءات المسجّلة المطابقة للبحث.', 'Matching recorded actions appear here.') }}</p>
  </section>
</template>
