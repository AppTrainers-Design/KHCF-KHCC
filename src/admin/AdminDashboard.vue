<script setup lang="ts">
import { computed } from 'vue'
import { useCashDesk } from '@/services/cashDesk'
import { useTransactions } from '@/stores/useTransactions'
import { useEnquiries } from '@/stores/useEnquiries'
import { useApiLog } from '@/services/api'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { hasPermission } from '@/services/workspaceIdentity'
import type { AdminRole } from '@/data/adminAccess'
import { pagesInCms } from '@/stores/usePublicationState'

const props = defineProps<{ role?: AdminRole }>()
const { l, price, num } = useLocalized()
const { to } = useDoor()
const { transactions } = useTransactions()
const { enquiries } = useEnquiries()
const { log } = useApiLog()
const { sessions } = useCashDesk()
const can = (right: Parameters<typeof hasPermission>[1]) => hasPermission({ adminRole: props.role }, right)
const paid = computed(() => transactions.value.filter((event) => event.status === 'confirmed'))
const pending = computed(() => transactions.value.filter((event) => event.status === 'pending').length)
const total = computed(() => paid.value.reduce((sum, event) => sum + Math.round(event.amount * 1000), 0) / 1000)
</script>

<template>
  <div class="admin-cards">
    <section v-if="can('finance')" class="stone admin-panel">
      <h3>{{ l('المعاملات', 'Transactions') }}</h3>
      <dl class="admin-metadata mt-3">
        <div><dt>{{ l('إجمالي المبلغ المؤكد', 'Confirmed amount') }}</dt><dd><bdi>{{ price(total) }} JOD</bdi></dd></div>
        <div><dt>{{ l('معاملات معلّقة', 'Pending payments') }}</dt><dd>{{ num(pending) }}</dd></div>
        <div><dt>{{ l('عهد بانتظار المراجعة', 'Cash sessions awaiting review') }}</dt><dd>{{ num(sessions.filter((item) => item.status === 'review').length) }}</dd></div>
      </dl>
      <RouterLink :to="to('admin/transactions')" class="link mt-2 inline-flex min-h-11 items-center">{{ l('افتح المعاملات', 'Open transactions') }}</RouterLink>
    </section>
    <section v-if="can('edit') || can('publish')" class="stone admin-panel">
      <h3>{{ l('المحتوى', 'Content') }}</h3>
      <dl class="admin-metadata mt-3">
        <div><dt>{{ l('نسخ قيد المراجعة', 'Versions in review') }}</dt><dd>{{ num(Object.values(pagesInCms).filter((state) => state.working?.stage === 'review').length) }}</dd></div>
        <div><dt>{{ l('طلبات عامة مستلمة', 'Public enquiries received') }}</dt><dd>{{ num(enquiries.length) }}</dd></div>
      </dl>
      <RouterLink :to="to('admin/content')" class="link mt-2 inline-flex min-h-11 items-center">{{ l('افتح سير المحتوى', 'Open content workflow') }}</RouterLink>
    </section>
    <section v-if="can('integrations')" class="stone admin-panel">
      <h3>{{ l('سلامة التكاملات', 'Integration health') }}</h3>
      <dl class="admin-metadata mt-3">
        <div><dt>{{ l('النداءات المسجّلة', 'Logged calls') }}</dt><dd>{{ num(log.length) }}</dd></div>
        <div><dt>{{ l('نداءات فيها أخطاء', 'Calls with errors') }}</dt><dd>{{ num(log.filter((entry) => !entry.ok).length) }}</dd></div>
      </dl>
      <RouterLink :to="to('admin/monitoring')" class="link mt-2 inline-flex min-h-11 items-center">{{ l('افتح المراقبة', 'Open monitoring') }}</RouterLink>
    </section>
  </div>
</template>
