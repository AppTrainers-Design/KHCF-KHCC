<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHero from '@/components/page/PageHero.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { demoEvidence, evidenceDomains, type EvidenceStatus } from '@/data/demoEvidence'
import { resetDemo } from '@/stores/persist'
import { DEMO_OTP } from '@/services/identity'
import { WORKSPACE_PASSWORD } from '@/services/workspaceIdentity'

const { to } = useDoor()
const { l, tx, num } = useLocalized()
const title = { ar: 'دليل المقيّم', en: 'Evaluator guide' }
useTitle(() => tx(title))
const domain = ref('')
const status = ref('')
const dialog = ref<HTMLDialogElement | null>(null)
const statuses = computed<Record<EvidenceStatus, string>>(() => ({
  shown: l('معروض', 'Demonstrated'),
  simulated: l('محاكى', 'Simulated'),
  production: l('التنفيذ الفعلي', 'Production implementation'),
}))
const evidence = computed(() => demoEvidence.filter((row) => (!domain.value || row.domain === domain.value) && (!status.value || row.status === status.value)))
const indexed = computed(() => demoEvidence.some((row) => row.requirementId))
const tour = [
  { path: '', ar: 'ابدأ من المؤسسة، ثم انتقل إلى المركز من مبدّل الموقع.', en: 'Start at the Foundation and switch to the Center from the website header.' },
  { path: 'donate', ar: 'جرّب التبرّع ببطاقة وشاهد إصدار الإيصال من ERP.', en: 'Try a card donation and see the ERP issue the receipt.' },
  { path: 'track?ref=DON-261207-7302', ar: 'قارن بين دفعة بنكية معلّقة والإيصال المؤكّد.', en: 'Compare a pending bank payment with a confirmed receipt.' },
  { path: 'agent', ar: 'افتح عهدة وسجّل دفعة، أو أرسل رابط دفع وافتحه بتبويب ثانٍ من نفس المتصفح.', en: 'Open a cash session or send a payment link and open it in a second tab in the same browser.' },
  { path: 'partner', ar: 'افتح رابط إحالة وأكمل اشتراك CCI من التطبيق، ثم ارجع لمؤشرات الوسيط.', en: 'Open a referral link, complete CCI enrolment in the app and return to the partner totals.' },
  { path: 'admin', ar: 'ادخل كمشرف وافتح المعاملات والتسوية وكتالوج التكاملات.', en: 'Sign in as supervisor and open transactions, cash reconciliation and the integration catalogue.' },
]

function reset() {
  resetDemo()
  location.reload()
}
</script>

<template>
  <PageHero :title="title" compact :lede="{ ar: 'جرّب مسارات الديمو، واعثر على الشاشة المرتبطة بكل قدرة.', en: 'Try the demo journeys and find the screen that demonstrates each capability.' }" />
  <div class="container-page guide">
    <div class="top">
      <section class="stone panel" aria-labelledby="guide-tour">
        <h2 id="guide-tour" class="text-[1.35rem] font-bold">{{ l('جولة مقترحة', 'Suggested walkthrough') }}</h2>
        <ol class="mt-3 list-decimal space-y-2 ps-5">
          <li v-for="item in tour" :key="item.path"><RouterLink :to="to(item.path)" class="link">{{ tx(item) }}</RouterLink></li>
        </ol>
      </section>
      <section class="stone stone--pale panel" aria-labelledby="guide-login">
        <h2 id="guide-login" class="text-[1.35rem] font-bold">{{ l('بيانات الدخول التجريبية', 'Demo sign-in details') }}</h2>
        <dl class="credentials mt-3">
          <div><dt>{{ l('الإدارة والوكيل والوسيط', 'Admin, agent and partner') }}</dt><dd>{{ l('اختر الحساب، واستخدم كلمة المرور', 'Choose the account and use password') }} <bdi class="font-bold">{{ WORKSPACE_PASSWORD }}</bdi></dd></div>
          <div><dt>{{ l('حساب المتبرع والتطبيق', 'Donor and app account') }}</dt><dd><bdi>0790000001</bdi></dd></div>
          <div><dt>{{ l('رمز التحقق', 'Verification code') }}</dt><dd><bdi>{{ DEMO_OTP }}</bdi></dd></div>
        </dl>
        <div class="mt-3 flex flex-wrap gap-3">
          <RouterLink :to="to('app')" class="link inline-flex min-h-11 items-center">{{ l('افتح التطبيق', 'Open the app') }}</RouterLink>
          <RouterLink :to="to('assistant')" class="link inline-flex min-h-11 items-center">{{ l('معاينة المساعد', 'Assistant preview') }}</RouterLink>
        </div>
      </section>
    </div>
    <section class="stone panel" aria-labelledby="guide-matrix">
      <h2 id="guide-matrix" class="text-[1.35rem] font-bold">{{ indexed ? l('مصفوفة Schedule A', 'Schedule A matrix') : l('مصفوفة أدلة الديمو', 'Demo evidence matrix') }}</h2>
      <p v-if="!indexed" class="mt-2 text-sm text-ink-700">{{ l('فلتر حسب المجال أو الحالة وافتح الشاشة المرتبطة بكل قدرة في الديمو.', 'Filter by domain or status and open the corresponding demo screen.') }}</p>
      <form class="filters" @submit.prevent>
        <div><label for="evidence-domain">{{ l('المجال', 'Domain') }}</label><select id="evidence-domain" v-model="domain" class="field"><option value="">{{ l('كل المجالات', 'All domains') }}</option><option v-for="(item, key) in evidenceDomains" :key="key" :value="key">{{ tx(item) }}</option></select></div>
        <div><label for="evidence-status">{{ l('الحالة', 'Status') }}</label><select id="evidence-status" v-model="status" class="field"><option value="">{{ l('كل الحالات', 'All statuses') }}</option><option v-for="(item, key) in statuses" :key="key" :value="key">{{ item }}</option></select></div>
      </form>
      <p class="mt-3 text-sm" aria-live="polite">{{ l(`${num(evidence.length)} نتيجة`, `${num(evidence.length)} results`) }}</p>
      <div class="evidence-scroll">
        <table>
          <thead><tr><th v-if="indexed" scope="col">{{ l('رقم المتطلب', 'Requirement ID') }}</th><th scope="col">{{ l('المجال', 'Domain') }}</th><th scope="col">{{ l('القدرة', 'Capability') }}</th><th scope="col">{{ l('الحالة', 'Status') }}</th><th scope="col">{{ l('الدليل', 'Evidence') }}</th></tr></thead>
          <tbody><tr v-for="(row, index) in evidence" :key="row.requirementId ?? index">
            <td v-if="indexed"><bdi>{{ row.requirementId ?? '—' }}</bdi></td><td>{{ tx(evidenceDomains[row.domain]) }}</td><td>{{ tx(row) }}</td><td>{{ statuses[row.status] }}</td>
            <td><RouterLink v-if="row.path !== undefined" :to="to(row.path)" class="link inline-flex min-h-11 items-center" :aria-label="l('افتح', 'Open') + ' ' + tx(row)">{{ l('افتح الشاشة', 'Open screen') }}</RouterLink><span v-else>—</span></td>
          </tr></tbody>
        </table>
      </div>
    </section>
    <section class="stone stone--pale panel">
      <h2 class="text-[1.35rem] font-bold">{{ l('إعادة ضبط الديمو', 'Reset the demo') }}</h2>
      <p class="mt-2 text-sm">{{ l('ابدأ بالجولة من بياناتها الأصلية. ستُحذف معاملات الديمو ومسودّاته وجلساته من هذا المتصفح.', 'Start again with the original sample data. Reset clears demo transactions, drafts and sessions from this browser.') }}</p>
      <button type="button" class="btn btn-line mt-3" @click="dialog?.showModal()">{{ l('أعد ضبط الديمو', 'Reset demo') }}</button>
    </section>
  </div>
  <dialog ref="dialog" class="stone confirm" aria-labelledby="reset-confirm-title">
    <h2 id="reset-confirm-title" class="text-[1.35rem] font-bold">{{ l('تأكيد إعادة الضبط', 'Confirm reset') }}</h2>
    <div class="mt-4 flex flex-wrap gap-2">
      <button type="button" class="btn btn-line" autofocus @click="dialog?.close()">{{ l('ارجع', 'Cancel') }}</button>
      <button type="button" class="btn btn-ink" @click="reset">{{ l('أكّد إعادة الضبط', 'Confirm reset') }}</button>
    </div>
  </dialog>
</template>

<style scoped>
.guide { display: grid; gap: 20px; margin-top: 22px; }
.top, .filters { display: grid; gap: 20px; }
.panel { padding: clamp(18px, 3vw, 32px); min-width: 0; }
.credentials dt { font-weight: 700; }
.credentials dd { margin-bottom: 8px; }
.filters { margin-top: 16px; }
.filters label { display: block; margin-bottom: 5px; font-weight: 600; }
.evidence-scroll { overflow-x: auto; margin-top: 8px; }
table { width: 100%; border-collapse: collapse; font-size: 15px; }
thead { background: var(--color-kh-fog); color: var(--color-kh-primary); }
tbody tr:hover { background: var(--color-kh-fog); }
th, td { text-align: start; padding: 8px; border-bottom: 1px solid var(--color-stone-400); }
.confirm { margin: auto; padding: 24px; color: var(--color-ink-900); max-width: calc(100vw - 24px); }
.confirm::backdrop { background: rgb(16 45 83 / 0.5); }
@container flow (width >= 48rem) {
  .top { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); }
  .filters { grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 41rem; }
}
</style>
