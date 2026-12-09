<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { Plus, Trash2 } from 'lucide-vue-next'
import { useCashDesk } from '@/services/cashDesk'
import { useFlows, withCheckout } from '@/services/flows'
import { erp, type Quote } from '@/services/erp'
import { accountPhone } from '@/services/identity'
import { requireWorkspace } from '@/services/workspaceIdentity'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { useAgentDrafts, type AgentDraft } from '@/stores/useAgentDrafts'
import type { Member, Policy } from '@/stores/usePolicies'
import { useTransactions, type TxType } from '@/stores/useTransactions'

const props = defineProps<{ operator: string; offline: boolean }>()
const emit = defineEmits<{ created: [reference: string] }>()
const { t, l, price } = useLocalized()
const explain = useServiceError()
const flows = useFlows()
const desk = useCashDesk()
const { transactions, byRef } = useTransactions()
const initial = (): AgentDraft => ({
  type: 'donation', name: '', phone: '', nationalId: '', age: '', members: [], policyNo: '',
  amount: '', purpose: 'general', method: 'link', terminal: '',
})
const { drafts, save, remove } = useAgentDrafts(props.operator)
const form = ref<AgentDraft>(initial())
const formRoot = ref<HTMLFormElement | null>(null)
const feedback = ref<HTMLElement | null>(null)
const activeRef = ref('')
const error = ref('')
const message = ref('')
const busy = ref(false)
const quoteState = ref<{ key: string; quote: Quote; policy?: Policy } | null>(null)
const result = computed(() => activeRef.value ? byRef(activeRef.value) : undefined)
const quoteKey = computed(() => form.value.type === 'cci-renew'
  ? JSON.stringify([form.value.type, form.value.policyNo.trim().toUpperCase(), accountPhone(form.value.phone)])
  : JSON.stringify([form.value.type, form.value.age, form.value.members]))
const priced = computed(() => quoteState.value?.key === quoteKey.value ? quoteState.value : null)
const live = () => !props.offline && navigator.onLine
const opts = { channel: 'agent' } as const
const allowedPurposes = ['general', 'zakat', 'sadaqa', 'patients', 'children', 'research']
const types: TxType[] = ['donation', 'cci-new', 'cci-renew']
const methods = ['link', 'cash', 'pos'] as const
const fullForm = computed(() => !!activeRef.value || busy.value)
const phone = () => accountPhone(form.value.phone)
const validAge = (value: string | number) => /^\d{1,3}$/.test(String(value).trim()) && Number(value) <= 120

function clearForm() {
  form.value = initial()
  quoteState.value = null
  activeRef.value = ''
  message.value = ''
  error.value = ''
}

function saveDraft() {
  save(form.value)
  message.value = l('حُفظت المسودة للرجوع إليها قبل اعتماد الدفع.', 'Draft saved for review before payment.')
  error.value = ''
}

function loadDraft() {
  clearForm()
  const draft = drafts.value[props.operator]
  if (draft) form.value = JSON.parse(JSON.stringify(draft)) as AgentDraft
  message.value = l('تم تحميل المسودة للمراجعة.', 'Draft loaded for review.')
}

async function getQuote() {
  if (busy.value || !live()) return
  error.value = ''
  message.value = ''
  const formValue = form.value
  const key = quoteKey.value
  if (formValue.type === 'cci-new' && (![formValue.age, ...formValue.members.map((member) => member.age)].every(validAge))) {
    error.value = l('أدخل عمراً صحيحاً لكل شخص.', 'Enter a valid age for each person.')
    return
  }
  if (formValue.type === 'cci-renew' && (!formValue.policyNo.trim() || phone().length < 7)) {
    error.value = l('أدخل رقم الاشتراك والهاتف المسجّل.', 'Enter the policy number and registered phone.')
    return
  }
  busy.value = true
  try {
    requireWorkspace('agent')
    if (formValue.type === 'cci-renew') {
      const found = await erp.renewalQuote(formValue.policyNo.trim(), phone(), opts)
      quoteState.value = { key, ...found }
    } else if (formValue.type === 'cci-new') {
      const members: Member[] = [
        { name: '', relation: 'self', age: Number(formValue.age) },
        ...formValue.members.map((member) => ({ relation: member.relation, age: Number(member.age), name: '' })),
      ]
      quoteState.value = { key, quote: await erp.quoteCci(members, opts) }
    }
  } catch (e) {
    quoteState.value = null
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}

async function submit() {
  if (busy.value || !live()) return
  error.value = ''
  message.value = ''
  const formValue = form.value
  const method = formValue.method
  if (!activeRef.value && !formRoot.value?.reportValidity()) return
  if (formValue.type !== 'cci-renew' && (formValue.name.trim().length < 2 || !/^\d{7,15}$/.test(phone()))) {
    error.value = l('أدخل اسم العميل ورقم هاتف صالحاً.', 'Enter the customer name and a valid phone number.')
    return
  }
  if (formValue.type !== 'donation' && (!priced.value || Date.parse(priced.value.quote.validUntil) <= Date.now())) {
    error.value = l('اطلب عرض سعر صالحاً من ERP قبل إكمال الدفع.', 'Get a valid ERP quote before completing payment.')
    return
  }
  const proof = formValue.terminal.trim().toUpperCase()
  if (method === 'pos' && (!/^[A-Z0-9-]{4,36}$/.test(proof) || transactions.value.some((entry) => entry.ref !== activeRef.value && entry.inPersonRef === proof))) {
    error.value = l('استخدم مرجع POS صالحاً لم يُسجّل من قبل.', 'Use a valid POS reference that has not been recorded before.')
    return
  }
  busy.value = true
  try {
    if (!activeRef.value) await withCheckout(async () => {
      if (requireWorkspace('agent').id !== props.operator) return
      desk.refresh()
      const sessionBefore = desk.openFor(props.operator)
      if (method === 'cash' && !sessionBefore) {
        error.value = l('افتح عهدة نقدية قبل استلام النقد.', 'Open a cash session before taking cash.')
        return
      }
      let payer = { name: formValue.name.trim(), phone: phone(), email: '' }
      let amount = Number(formValue.amount)
      let policyNo: string | undefined
      if (formValue.type === 'donation' && (!Number.isFinite(amount) || amount < 1 || amount > 100_000)) {
        error.value = l('أدخل مبلغاً بين 1 و100,000 د.أ.', 'Enter an amount between JOD 1 and 100,000.')
        return
      }
      const quoted = priced.value
      if (formValue.type === 'cci-new' && quoted) {
        const holder = { ...payer, nationalId: formValue.nationalId.trim() }
        const quote = { ...quoted.quote, lines: quoted.quote.lines.map((line, index) => ({
          ...line, name: index ? formValue.members[index - 1].name.trim() : payer.name,
        })) }
        if (quote.lines.some((line) => line.name.length < 2)) {
          error.value = l('أدخل اسم كل فرد في الاشتراك.', 'Enter each member’s name.')
          return
        }
        const enrolled = await erp.enrollCci(quote, holder, opts)
        amount = quote.total
        policyNo = enrolled.policyNo
      } else if (formValue.type === 'cci-renew' && quoted?.policy) {
        const { name, phone, email } = quoted.policy.holder
        payer = { name, phone, email }
        policyNo = quoted.policy.policyNo
        amount = quoted.quote.total
      }
      desk.refresh()
      const currentSession = desk.openFor(props.operator)
      if (requireWorkspace('agent').id !== props.operator || !live()) return
      if (method === 'cash' && sessionBefore?.id !== currentSession?.id) {
        error.value = l('تغيّرت العهدة النقدية أثناء العملية. راجع العهدة ثم حاول مرة أخرى.', 'The cash session changed. Check the session and try again.')
        return
      }
      const tx = flows.start({
        type: formValue.type, payer, amount, policyNo, channel: 'agent', operator: props.operator,
        purpose: formValue.type === 'donation' ? formValue.purpose : undefined,
        frequency: formValue.type === 'donation' ? 'once' : undefined,
        cashSessionId: method === 'cash' ? currentSession?.id : undefined,
        payMethod: method,
      })
      activeRef.value = tx.ref
      emit('created', tx.ref)
    })
    if (!activeRef.value) return
    if (method === 'link') await flows.pay(activeRef.value, 'link')
    else await flows.confirmAssisted(activeRef.value, method, proof)
    remove()
    message.value = method === 'link' ? l('رابط الدفع جاهز للمشاركة.', 'Payment link is ready to share.') : l('تأكّد الدفع وصدر الإيصال.', 'Payment confirmed and receipt issued.')
    await nextTick()
    feedback.value?.focus()
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="stone checkout" aria-labelledby="agent-new">
    <h3 id="agent-new" class="text-[1.35rem] font-bold">{{ l('معاملة جديدة', 'New transaction') }}</h3>
    <form ref="formRoot" class="mt-3" novalidate @submit.prevent="submit">
      <fieldset class="form-grid" :disabled="fullForm">
        <div>
          <label for="agent-type">{{ l('نوع المعاملة', 'Transaction type') }}</label>
          <select id="agent-type" v-model="form.type" class="field">
            <option v-for="type in types" :key="type" :value="type">{{ t(`tx.type.${type}`) }}</option>
          </select>
        </div>
        <div>
          <label for="agent-phone">{{ l('هاتف العميل', 'Customer phone') }}</label>
          <input id="agent-phone" v-model="form.phone" class="field" type="tel" dir="ltr" required />
        </div>
        <div v-if="form.type !== 'cci-renew'">
          <label for="agent-name">{{ l('اسم العميل', 'Customer name') }}</label>
          <input id="agent-name" v-model="form.name" class="field" required />
        </div>
        <template v-if="form.type === 'donation'">
          <div>
            <label for="agent-amount">{{ l('المبلغ (د.أ)', 'Amount (JOD)') }}</label>
            <input id="agent-amount" v-model="form.amount" type="number" min="1" max="100000" step=".001" class="field" dir="ltr" required />
          </div>
          <div>
            <label for="agent-purpose">{{ t('donate.purpose') }}</label>
            <select id="agent-purpose" v-model="form.purpose" class="field">
              <option v-for="item in allowedPurposes" :key="item" :value="item">{{ t(`donate.purposes.${item}`) }}</option>
            </select>
          </div>
        </template>
        <template v-else-if="form.type === 'cci-new'">
          <div>
            <label for="agent-id">{{ l('الرقم الوطني التجريبي', 'Sample national ID') }}</label>
            <input id="agent-id" v-model="form.nationalId" class="field" inputmode="numeric" pattern="[0-9]{10}" dir="ltr" required />
          </div>
          <div>
            <label for="agent-age">{{ l('عمر المشترك', 'Holder age') }}</label>
            <input id="agent-age" v-model="form.age" class="field" inputmode="numeric" type="number" min="0" max="120" dir="ltr" required />
          </div>
          <fieldset v-for="(member, index) in form.members" :key="index" class="member wide">
            <legend class="font-semibold">{{ l('فرد من العائلة', 'Family member') }}</legend>
            <label :for="`agent-member-${index}`">{{ l('الاسم', 'Name') }}</label>
            <input :id="`agent-member-${index}`" v-model="member.name" class="field" required />
            <div class="form-grid mt-2">
              <div>
                <label :for="`agent-relation-${index}`">{{ l('الصلة', 'Relation') }}</label>
                <select :id="`agent-relation-${index}`" v-model="member.relation" class="field">
                  <option value="spouse">{{ l('الزوج أو الزوجة', 'Spouse') }}</option>
                  <option value="child">{{ l('ابن أو ابنة', 'Child') }}</option>
                  <option value="parent">{{ l('الأب أو الأم', 'Parent') }}</option>
                </select>
              </div>
              <div>
                <label :for="`agent-age-${index}`">{{ l('العمر', 'Age') }}</label>
                <input :id="`agent-age-${index}`" v-model="member.age" type="number" min="0" max="120" class="field" dir="ltr" required />
              </div>
            </div>
            <button type="button" class="btn btn-line mt-2" @click="form.members.splice(index, 1)"><Trash2 :size="15" aria-hidden="true" />{{ l('احذف الفرد', 'Remove member') }}</button>
          </fieldset>
          <div class="wide">
            <button type="button" class="btn btn-line" :disabled="form.members.length >= 7" @click="form.members.push({ name: '', age: '', relation: 'child' })">
              <Plus :size="16" aria-hidden="true" />{{ l('أضف فرداً', 'Add family member') }}
            </button>
          </div>
        </template>
        <div v-else>
          <label for="agent-policy">{{ l('رقم الاشتراك', 'Policy number') }}</label>
          <input id="agent-policy" v-model="form.policyNo" class="field" placeholder="P-2025-004812" dir="ltr" required />
        </div>
        <div v-if="form.type !== 'donation'" class="wide">
          <button type="button" class="btn btn-line" :disabled="offline" @click="getQuote">{{ l('اطلب سعر ERP', 'Get ERP quote') }}</button>
          <p v-if="priced" class="quote mt-2 font-semibold" role="status">{{ l('السعر السنوي', 'Annual premium') }} · <bdi>{{ price(priced.quote.total) }} JOD</bdi></p>
        </div>
        <div>
          <label for="agent-method">{{ l('طريقة الدفع', 'Payment method') }}</label>
          <select id="agent-method" v-model="form.method" class="field">
            <option v-for="method in methods" :key="method" :value="method">{{ t(`tx.method.${method}`) }}</option>
          </select>
        </div>
      </fieldset>
      <div v-if="form.method === 'pos'" class="mt-3">
        <label for="agent-terminal">{{ l('مرجع الحركة على جهاز POS', 'POS terminal reference') }}</label>
        <input id="agent-terminal" v-model="form.terminal" class="field" dir="ltr" maxlength="36" :disabled="busy || result?.status === 'confirmed'" required />
      </div>
      <p v-if="error" class="mt-3 font-semibold text-err-700" role="alert">{{ error }}</p>
      <p v-if="message" ref="feedback" class="checkout-feedback mt-3 text-ink-700" role="status" tabindex="-1">{{ message }}</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <button v-if="!result || result.status === 'initiated' || result.status === 'pending' && form.method !== 'link'" type="submit" class="btn btn-ink" :disabled="offline || busy">
          {{ form.method === 'link' ? l('أنشئ رابط دفع', 'Create payment link') : l('ثبّت الدفع', 'Record payment') }}
        </button>
        <button v-if="!activeRef" type="button" class="btn btn-line" :disabled="busy" @click="saveDraft">{{ l('احفظ مسودة', 'Save draft') }}</button>
        <button v-if="drafts[operator] && !activeRef" type="button" class="btn btn-line" :disabled="busy" @click="loadDraft">{{ l('استرجع المسودة', 'Load draft') }}</button>
        <button v-if="activeRef" type="button" class="btn btn-line" :disabled="busy || result?.status === 'initiated' && form.method === 'cash'" @click="clearForm">{{ l('ابدأ معاملة ثانية', 'Start another transaction') }}</button>
      </div>
    </form>
  </section>
</template>

<style scoped>
.checkout { min-width: 0; padding: clamp(20px, 3vw, 32px); }
.form-grid { display: grid; gap: 10px 14px; min-width: 0; }
.wide { grid-column: 1 / -1; }
label { display: block; font-weight: 600; margin-bottom: 4px; }
.member { border: 1px solid var(--color-stone-400); min-width: 0; padding: 12px; }
.member legend { padding-inline: 5px; }
@container flow (width >= 52rem) {
  .form-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
