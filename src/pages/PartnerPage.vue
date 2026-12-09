<script setup lang="ts">
import { Copy } from 'lucide-vue-next'
import WorkspaceGate from '@/components/flow/WorkspaceGate.vue'
import QrCode from '@/components/ui/QrCode.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { useTransactions } from '@/stores/useTransactions'
import { partners, useReferral, type PartnerId } from '@/services/referral'
import { ref } from 'vue'

const { to } = useDoor()
const { l, tx, price, num } = useLocalized()
const { transactions } = useTransactions()
const { visits } = useReferral()
const title = { ar: 'مساحة الوسيط', en: 'Partner workspace' }
useTitle(() => tx(title))
const copied = ref(false)
const link = (id: string) => `${location.origin}${location.pathname}#${to(`r/${partners[id as PartnerId].token}`)}`
const visitsFor = (id: string) => visits.value[id as PartnerId] ?? 0
const assigned = (id: string) => transactions.value.filter((item) => item.partner === id)
const confirmed = (id: string) => assigned(id).filter((item) => item.status === 'confirmed')
const total = (id: string) => confirmed(id).reduce((sum, event) => sum + Math.round(event.amount * 1000), 0) / 1000

async function copy(id: string, event: MouseEvent) {
  const button = event.currentTarget as HTMLElement
  try {
    await navigator.clipboard.writeText(link(id))
    copied.value = true
  } catch {
    button.closest('.share-details')?.querySelector('input')?.select()
  }
}
</script>

<template>
  <WorkspaceGate role="partner" :title="title" :lede="{ ar: 'شارك رابط الإحالة وتابع الأرقام المجمّعة.', en: 'Share a referral link and view aggregate activity.' }">
    <template #default="{ operator }">
      <div class="partner-grid">
        <section class="stone panel" aria-labelledby="referral-share">
          <h3 id="referral-share" class="text-[1.35rem] font-bold">{{ l('رابط الإحالة', 'Referral link') }}</h3>
          <div class="share">
            <QrCode class="qr-code" :value="link(operator)" :label="l('رمز QR للإحالة', 'Referral QR code')" />
            <div class="share-details">
              <label for="partner-link" class="visually-hidden">{{ l('رابط الإحالة', 'Referral link') }}</label>
              <input id="partner-link" class="field" readonly dir="ltr" :value="link(operator)" @focus="($event.target as HTMLInputElement).select()" />
              <div class="mt-2 flex flex-wrap items-center gap-2">
                <button type="button" class="btn btn-line" @click="copy(operator, $event)">
                  <Copy :size="16" aria-hidden="true" /> {{ copied ? l('تم النسخ', 'Copied') : l('انسخ الرابط', 'Copy link') }}
                </button>
                <RouterLink class="link inline-flex min-h-11 items-center" :to="to(`r/${partners[operator as PartnerId].token}`)">{{ l('افتح رابط الإحالة', 'Open referral link') }}</RouterLink>
              </div>
            </div>
          </div>
        </section>
        <section class="stone stone--pale panel" aria-labelledby="referral-activity">
          <h3 id="referral-activity" class="text-[1.35rem] font-bold">{{ l('نشاط الإحالات', 'Referral activity') }}</h3>
          <dl class="metrics" aria-live="polite">
            <div><dt>{{ l('زيارات الرابط', 'Link visits') }}</dt><dd>{{ num(visitsFor(operator)) }}</dd></div>
            <div><dt>{{ l('المعاملات المرتبطة', 'Attributed transactions') }}</dt><dd>{{ num(assigned(operator).length) }}</dd></div>
            <div><dt>{{ l('المعاملات المؤكدة', 'Confirmed transactions') }}</dt><dd>{{ num(confirmed(operator).length) }}</dd></div>
            <div><dt>{{ l('المبلغ المؤكد', 'Confirmed amount') }}</dt><dd><bdi>{{ price(total(operator)) }} JOD</bdi></dd></div>
          </dl>
          <p class="mt-3 text-sm text-ink-700">{{ l('تحتسب الدائرة المالية العمولة.', 'Finance calculates commission.') }}</p>
        </section>
      </div>
    </template>
  </WorkspaceGate>
</template>

<style scoped>
.partner-grid { display: grid; gap: 10px; align-items: start; }
.panel { padding: clamp(20px, 3vw, 32px); min-width: 0; }
.share { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; margin-top: 14px; }
.qr-code { flex: none; width: 7rem; background: white; padding: 10px; }
.share-details { flex: 1 1 13rem; min-width: 0; }
.metrics { margin-top: 12px; }
.metrics div { display: flex; justify-content: space-between; gap: 10px; border-top: 1px solid var(--color-stone-400); padding: 9px 0; }
.metrics dd { font-weight: 700; }
@container flow (width >= 54rem) {
  .partner-grid { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); }
}
</style>
