<script setup lang="ts">
import WorkspaceGate from '@/components/flow/WorkspaceGate.vue'
import AgentDesk from '@/components/flow/AgentDesk.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'

const { tx } = useLocalized()
const title = { ar: 'مساحة الوكيل', en: 'Agent workspace' }
useTitle(() => tx(title))
</script>

<template>
  <WorkspaceGate role="agent" :title="title" :lede="{ ar: 'سجّل التبرعات واشتراكات CCI، وتابع الدفعات والعهدة النقدية.', en: 'Record donations and CCI enrolments, take payments and reconcile cash.' }">
    <template #default="{ operator }">
      <AgentDesk :key="operator" :operator="operator" />
    </template>
  </WorkspaceGate>
</template>
