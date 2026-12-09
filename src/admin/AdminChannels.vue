<script setup lang="ts">
import { computed } from 'vue'
import { useCashDesk } from '@/services/cashDesk'
import { partners, useReferral } from '@/services/referral'
import { useTransactions } from '@/stores/useTransactions'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useUserDirectory } from '@/services/workspaceIdentity'

const { l, tx, price, num } = useLocalized()
const { to } = useDoor()
const { sessions } = useCashDesk()
const { transactions } = useTransactions()
const { visits } = useReferral()
const { entries } = useUserDirectory()
const agents = computed(() => entries().filter((entry) => entry.role === 'agent'))
const forAgent = (id: string) => transactions.value.filter((row) => row.operator === id).length
const partnerConfirmed = (id: string) => transactions.value.filter((row) => row.partner === id && row.status === 'confirmed')
</script>

<template>
  <section class="stone admin-panel">
    <h3>{{ l('الوكلاء والعهد النقدية', 'Agents and cash sessions') }}</h3>
    <div class="admin-table"><table>
      <thead><tr><th scope="col">{{ l('الوكيل', 'Agent') }}</th><th scope="col">{{ l('المعاملات', 'Transactions') }}</th><th scope="col">{{ l('عهد مفتوحة', 'Open sessions') }}</th><th scope="col">{{ l('بانتظار المراجعة', 'Awaiting review') }}</th></tr></thead>
      <tbody><tr v-for="agent in agents" :key="agent.id">
        <td>{{ tx(agent) }}</td><td>{{ num(forAgent(agent.id)) }}</td>
        <td>{{ num(sessions.filter((row) => row.operator === agent.id && row.status === 'open').length) }}</td>
        <td>{{ num(sessions.filter((row) => row.operator === agent.id && row.status === 'review').length) }}</td>
      </tr></tbody>
    </table></div>
    <RouterLink :to="to('admin/reconciliation')" class="link mt-2 inline-flex min-h-11 items-center">{{ l('افتح التسوية', 'Open cash reconciliation') }}</RouterLink>
  </section>
  <section class="stone admin-panel">
    <h3>{{ l('الوسطاء والإحالات', 'Partners and referrals') }}</h3>
    <div class="admin-table"><table>
      <thead><tr><th scope="col">{{ l('الوسيط', 'Partner') }}</th><th scope="col">{{ l('رابط الإحالة', 'Referral link') }}</th><th scope="col">{{ l('زيارات', 'Visits') }}</th><th scope="col">{{ l('معاملات مؤكدة', 'Confirmed transactions') }}</th><th scope="col">{{ l('المبلغ المؤكد', 'Confirmed amount') }}</th></tr></thead>
      <tbody><tr v-for="(partner, id) in partners" :key="id">
        <td>{{ tx(partner) }}</td><td><RouterLink class="link inline-flex items-center" :to="to(`r/${partner.token}`)"><bdi>{{ partner.token }}</bdi></RouterLink></td>
        <td>{{ num(visits[id] ?? 0) }}</td><td>{{ num(partnerConfirmed(id).length) }}</td>
        <td><bdi>{{ price(partnerConfirmed(id).reduce((sum, row) => sum + Math.round(row.amount * 1000), 0) / 1000) }} JOD</bdi></td>
      </tr></tbody>
    </table></div>
  </section>
</template>
