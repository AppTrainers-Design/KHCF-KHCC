
<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { HeartHandshake, X, Calculator } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { useServiceError } from '@/composables/useServiceError'
import { useFlows } from '@/services/flows'
import { erp } from '@/services/erp'
import { useEnquiries } from '@/stores/useEnquiries'
import { useTransactions, type PayMethod } from '@/stores/useTransactions'
import { campaignBySlug } from '@/data/campaigns'
import { cases } from '@/data/cases'
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'
import KhCheckoutSteps from '@/components/kh/KhCheckoutSteps.vue'
import KhDonationLanding from '@/components/kh/KhDonationLanding.vue'
import PageHero from '@/components/page/PageHero.vue'

/**
 * The donation journey: amount and frequency, what the gift is for, who gives it, and how to pay.
 * No card fields: card payments continue on the gateway's own page. Gifts above the major-gift
 * threshold go to a relationship manager instead of checkout.
 */
const route = useRoute()
const router = useRouter()
const { t, tx, l, num, price } = useLocalized()
const { to, channel, app } = useDoor()
const { start, saveDonationDraft, pay } = useFlows()
const { submit: enquire } = useEnquiries()
const explain = useServiceError()
useTitle(() => l('تبرّع', 'Donate'))

const PRESETS = app.value ? [10, 25, 50, 100, 250] : [10, 25, 50, 75, 100, 250]
const details = computed(() => app.value || Object.keys(route.query).some((key) => ['step', 'amount', 'freq', 'purpose', 'campaign', 'edit'].includes(key)))
const PURPOSES = ['general', 'zakat', 'sadaqa', 'patients', 'children', 'research', 'tribute', 'case'] as const
type Purpose = (typeof PURPOSES)[number]
const MAJOR = 10000

const { byRef } = useTransactions()
const campaign = ref<ReturnType<typeof campaignBySlug>>()
const editRef = computed(() => !app.value && typeof route.query.edit === 'string' ? route.query.edit : undefined)
const draft = computed(() => {
  const previous = editRef.value ? byRef(editRef.value) : undefined
  return previous?.type === 'donation' && previous.channel === 'web'
    && previous.status === 'initiated' && !previous.payMethod ? previous : undefined
})

function initialValues() {
  const qAmount = Number(route.query.amount ?? draft.value?.amount)
  const preset = PRESETS.includes(qAmount)
  const purpose = String(route.query.purpose ?? draft.value?.purpose)
  return {
    amount: preset ? qAmount : 25,
    other: Number.isFinite(qAmount) && qAmount > 0 && !preset ? String(qAmount) : '',
    useOther: Number.isFinite(qAmount) && qAmount > 0 && !preset,
    frequency: (route.query.freq === 'monthly' ? 'monthly' : 'once') as 'once' | 'monthly',
    purpose: ((PURPOSES as readonly string[]).includes(purpose) ? purpose : 'general') as Purpose,
    caseCode: draft.value?.patientCase ?? '',
    tributeKind: draft.value?.tribute?.kind ?? ('honour' as 'honour' | 'memory'),
    tributeName: draft.value?.tribute?.name ?? '',
    tributeMessage: draft.value?.tribute?.message ?? '',
    tributeNotify: draft.value?.tribute?.notify ?? '',
    anonymous: draft.value?.anonymous ?? false,
    name: draft.value?.payer.name ?? '',
    surname: '',
    phone: draft.value?.payer.phone ?? '',
    email: draft.value?.payer.email ?? '',
    tax: !!draft.value?.taxId,
    taxId: draft.value?.taxId ?? '',
    method: draft.value?.reviewMethod ?? ('card' as PayMethod),
  }
}
const v = reactive(initialValues())

const payerName = computed(() => [v.name.trim(), v.surname.trim()].filter(Boolean).join(' '))
const amount = computed(() => (v.useOther ? Number(v.other) : v.amount))
const major = computed(() => amount.value >= MAJOR)
watch(
  () => v.frequency,
  (f) => {
    if (f === 'monthly') v.method = 'card'
  },
)
watch(
  () => v.anonymous,
  (a) => {
    if (a) v.tax = false
  },
)

/* Zakat calculator: the ERP holds the nisab and does the sum. */
const zakatOpen = ref(false)
const assets = reactive({ cash: '', gold: '', trade: '', receivable: '', debts: '' })
const zakat = ref<Awaited<ReturnType<typeof erp.zakat>> | null>(null)
const zakatBusy = ref(false)
async function calcZakat() {
  zakatBusy.value = true
  const n = (s: string) => Math.max(0, Number(s) || 0)
  try {
    zakat.value = await erp.zakat({ cash: n(assets.cash), gold: n(assets.gold), trade: n(assets.trade), receivable: n(assets.receivable), debts: n(assets.debts) })
  } finally {
    zakatBusy.value = false
  }
}
function useZakat() {
  if (!zakat.value?.zakat) return
  v.useOther = true
  v.other = String(zakat.value.zakat)
}

/* Validation */
const tried = ref(false)
const errors = computed(() => {
  const e: Record<string, string> = {}
  if (!Number.isFinite(amount.value) || amount.value < 1 || v.useOther && !/^\d+(?:\.\d{1,3})?$/.test(v.other.trim())) {
    e.amount = l('أدخل ديناراً واحداً فأكثر، حتى ثلاث خانات عشرية.', 'Enter at least 1 JOD with up to three decimal places.')
  }
  if (v.purpose === 'case' && !v.caseCode) e.caseCode = l('اختر الحالة.', 'Choose a case.')
  if (v.purpose === 'tribute' && v.tributeName.trim().length < 2) e.tributeName = l('اكتب اسم الشخص.', 'Enter the person’s name.')
  if (!v.anonymous && v.name.trim().length < 2) e.name = l('اكتب اسمك، أو اختر التبرع دون اسم.', 'Enter your name, or choose to give anonymously.')
  const phone = v.phone.trim()
  if ((!v.anonymous || phone || major.value || v.frequency === 'monthly') && !/^\+?\d[\d\s-]{6,16}$/.test(phone)) e.phone = l('اكتب رقم هاتف صحيحاً للمتابعة.', 'Enter a valid phone number to continue.')
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = l('اكتب بريداً صحيحاً أو اتركه فارغاً.', 'Enter a valid email or leave it blank.')
  if (v.tax && !/^\d{9,10}$/.test(v.taxId.trim())) e.taxId = l('اكتب الرقم الوطني (10 أرقام) أو الرقم الضريبي (9 أرقام).', 'Enter a national ID (10 digits) or tax number (9 digits).')
  return e
})
const err = (k: string) => (tried.value ? errors.value[k] : undefined)

const busy = ref(false)
const majorRef = ref('')
const submitError = ref('')
watch(() => [route.name, route.query] as const, ([name]) => {
  if (name !== 'donate' && name !== 'app-donate') return
  Object.assign(v, initialValues())
  campaign.value = campaignBySlug(String(route.query.campaign ?? draft.value?.campaign ?? ''))
  tried.value = false
  majorRef.value = ''
  submitError.value = ''
}, { immediate: true })

async function submit() {
  if (busy.value || majorRef.value) return
  submitError.value = ''
  tried.value = true
  const first = Object.keys(errors.value)[0]
  if (first) {
    await nextTick()
    document.getElementById(`d-${first}`)?.focus()
    return
  }
  busy.value = true
  try {
    if (major.value) {
      majorRef.value = enquire({
        kind: 'contact',
        door: 'khcf',
        name: payerName.value || l('متبرع', 'Donor'),
        phone: v.phone.trim(),
        email: v.email.trim(),
        topic: l(`تبرع كبير ${num(amount.value)} د.أ`, `Major gift JOD ${num(amount.value)}`),
        message: t(`donate.purposes.${v.purpose}`),
      }).ref
      return
    }
    const input = {
      type: 'donation' as const,
      amount: amount.value,
      channel: channel.value,
      purpose: v.purpose,
      campaign: campaign.value?.slug,
      frequency: v.frequency,
      anonymous: v.anonymous,
      payer: { name: v.anonymous ? '' : payerName.value, phone: v.phone.trim(), email: v.email.trim() },
      taxId: v.tax ? v.taxId.trim() : undefined,
      tribute: v.purpose === 'tribute' ? { kind: v.tributeKind, name: v.tributeName.trim(), message: v.tributeMessage.trim(), notify: v.tributeNotify.trim() } : undefined,
      patientCase: v.purpose === 'case' ? v.caseCode : undefined,
    }
    const method = v.method === 'efawateercom' || v.method === 'cliq' ? v.method : 'card'
    const tx = app.value ? start(input) : await saveDonationDraft({ ...input, channel: 'web', reviewMethod: method }, editRef.value)
    if (app.value) await pay(tx.ref, method)
    await router.push(to(`pay/${tx.ref}${app.value ? '' : '?review=1'}`))
  } catch (e) {
    submitError.value = explain(e)
  } finally {
    busy.value = false
  }
}

const methods = computed(() => [
  { id: 'card' as const, title: l('بطاقة', 'Card'), text: l('تكمل الدفع في صفحة بوابة الدفع الآمنة. لا تُدخل بيانات البطاقة هنا.', 'You pay on the secure gateway page. No card details are entered here.') },
  { id: 'efawateercom' as const, title: 'eFAWATEERCOM', text: l('رقم فاتورة تدفعه من تطبيق بنكك. يبقى التبرع معلّقاً حتى يؤكد البنك.', 'A bill number to pay from your banking app. The gift stays pending until the bank confirms.') },
  { id: 'cliq' as const, title: 'CliQ', text: l('تحويل فوري إلى الاسم المستعار للمؤسسة. يتأكد بعد وصول التحويل.', 'An instant transfer to the Foundation’s alias. Confirmed once the transfer arrives.') },
])
const title = { ar: 'تبرّع', en: 'Donate' }
const lede = {
  ar: 'اختر المبلغ ووجهة التبرع وطريقة الدفع. يصدر الإيصال الرسمي من نظام ERP للمؤسسة بعد تأكيد الدفع فقط.',
  en: 'Choose the amount, what it is for and how to pay. The official receipt comes from the Foundation’s ERP, and only once payment is confirmed.',
}
</script>

<template>
  <div v-if="!details" class="kh kh-main-page"><KhDonationLanding /></div>
  <div v-else :class="{ 'kh kh-main-page checkout-page': !app }">
  <PageHero v-if="app" :title="title" :lede="lede" />
  <KhBreadcrumbs v-else :current="{ ar: 'بيانات التبرّع', en: 'Donation details' }" :parents="[{ label: { ar: 'التبرّع والدعم', en: 'Donate and support' }, path: 'donate' }]" />

  <section :class="app ? 'container-page body' : 'kh-main-container body checkout-body'">
    <KhCheckoutSteps v-if="!app" :step="1" />
    <h1 v-if="!app" class="kh-title checkout-heading">{{ l('بيانات التبرّع', 'Donation details') }}</h1>
    <form id="donate-form" class="courses" novalidate @submit.prevent="submit">
      <div class="main">
        <!-- Amount -->
        <fieldset class="stone stone--sun part">
          <legend class="part-title">{{ app ? l('المبلغ', 'Amount') : l('اختر المبلغ بالدينار الأردني', 'Choose the amount in Jordanian dinars') }}</legend>
          <div class="seg" role="radiogroup" :aria-label="t('donate.frequency')">
            <label :class="{ on: v.frequency === 'once' }"><input v-model="v.frequency" type="radio" name="freq" value="once" class="visually-hidden" />{{ t('donate.once') }}</label>
            <label :class="{ on: v.frequency === 'monthly' }"><input v-model="v.frequency" type="radio" name="freq" value="monthly" class="visually-hidden" />{{ t('donate.monthly') }}</label>
          </div>
          <div class="amounts" role="radiogroup" :aria-label="t('donate.amount')">
            <label v-for="a in PRESETS" :key="a" class="amt" :class="{ on: !v.useOther && v.amount === a }">
              <input type="radio" name="amt" class="visually-hidden" :checked="!v.useOther && v.amount === a" @change="(v.amount = a), (v.useOther = false)" />
              {{ num(a) }}
            </label>
            <label class="amt" :class="{ on: v.useOther }">
              <input type="radio" name="amt" class="visually-hidden" :checked="v.useOther" @change="v.useOther = true" />
              {{ t('donate.other') }}
            </label>
          </div>
          <div v-if="v.useOther" class="mt-3 max-w-[16rem]">
            <label for="d-amount" class="lbl">{{ t('donate.otherLabel') }}</label>
            <input id="d-amount" v-model="v.other" class="field" inputmode="decimal" dir="ltr" :aria-invalid="!!err('amount')" :aria-describedby="err('amount') ? 'e-amount' : undefined" />
          </div>
          <p v-if="err('amount')" id="e-amount" class="err">{{ err('amount') }}</p>
          <p v-if="v.frequency === 'monthly'" class="hint">{{ l('يحاكي الديمو إعداد تبرع شهري. يمكنك إيقافه من حسابك باستخدام رقم الهاتف المسجّل.', 'The demo simulates setting up a monthly gift. Use your registered phone to stop it from your account.') }}</p>
          <p v-if="major" class="hint strong">{{ l(`للتبرعات من ${num(MAJOR)} د.أ فأكثر، يتواصل معك مدير علاقات المتبرعين لترتيب التحويل والإيصال، بدلاً من الدفع الإلكتروني.`, `For gifts of JOD ${num(MAJOR)} or more, a donor relations manager arranges the transfer and receipt with you, instead of online payment.`) }}</p>
        </fieldset>

        <!-- Purpose -->
        <fieldset class="stone part">
          <legend class="part-title">{{ t('donate.purpose') }}</legend>
          <p v-if="campaign" class="campaign">
            <span>{{ l('ضمن حملة', 'Part of') }}: <strong>{{ tx(campaign.title) }}</strong></span>
            <button type="button" class="drop" :aria-label="l('إزالة الحملة', 'Remove campaign')" @click="campaign = undefined"><X :size="16" aria-hidden="true" /></button>
          </p>
          <label for="d-purpose" class="lbl">{{ l('اختر وجهة التبرع', 'Choose where it goes') }}</label>
          <select id="d-purpose" v-model="v.purpose" class="field max-w-[26rem]">
            <option v-for="p in PURPOSES" :key="p" :value="p">{{ t(`donate.purposes.${p}`) }}</option>
          </select>

          <div v-if="v.purpose === 'zakat'" class="sub">
            <button type="button" class="link inline-flex min-h-11 items-center gap-2" :aria-expanded="zakatOpen" @click="zakatOpen = !zakatOpen">
              <Calculator :size="18" aria-hidden="true" />{{ l('احسب زكاتك', 'Calculate your Zakat') }}
            </button>
            <div v-if="zakatOpen" class="zakat">
              <div v-for="k in (['cash', 'gold', 'trade', 'receivable', 'debts'] as const)" :key="k">
                <label :for="`z-${k}`" class="lbl">{{ { cash: l('النقد والأرصدة', 'Cash and balances'), gold: l('قيمة الذهب والفضة', 'Gold and silver value'), trade: l('عروض التجارة والأسهم', 'Trade goods and shares'), receivable: l('ديون لك مرجوّة السداد', 'Money owed to you'), debts: l('ديون عليك مستحقة', 'Debts you owe now') }[k] }}</label>
                <input :id="`z-${k}`" v-model="assets[k]" class="field" inputmode="decimal" dir="ltr" />
              </div>
              <div class="zakat-act">
                <button type="button" class="btn btn-ink" :disabled="zakatBusy" @click="calcZakat">{{ zakatBusy ? l('يحسب النظام…', 'Calculating…') : l('احسب', 'Calculate') }}</button>
              </div>
              <div v-if="zakat" class="zakat-out" role="status">
                <p v-if="zakat.due">
                  {{ l('زكاتك المستحقة', 'Zakat due') }}: <strong dir="ltr">{{ price(zakat.zakat) }} {{ t('donate.currency') }}</strong>
                  <button type="button" class="link ms-3" @click="useZakat">{{ l('تبرّع بهذا المبلغ', 'Give this amount') }}</button>
                </p>
                <p v-else>{{ l('صافي المال دون النصاب، فلا زكاة مستحقة الآن.', 'Your net wealth is below the nisab, so no Zakat is due now.') }}</p>
                <p class="text-[13px] text-ink-700">{{ l(`النصاب ${num(zakat.nisab)} د.أ (${zakat.basis})، من إعدادات الزكاة في نظام ERP بتاريخ ${zakat.nisabAsOf}. قيمة توضيحية.`, `Nisab JOD ${num(zakat.nisab)} (${zakat.basis}), from the ERP’s Zakat settings as of ${zakat.nisabAsOf}. Illustrative value.`) }}</p>
              </div>
            </div>
          </div>

          <div v-if="v.purpose === 'case'" class="sub">
            <label for="d-caseCode" class="lbl">{{ l('الحالة المعتمدة', 'Approved case') }}</label>
            <select id="d-caseCode" v-model="v.caseCode" class="field max-w-[30rem]" :aria-invalid="!!err('caseCode')" :aria-describedby="err('caseCode') ? 'e-case' : 'h-case'">
              <option value="" disabled>{{ t('form.choose') }}</option>
              <option v-for="c in cases" :key="c.code" :value="c.code">{{ c.code }} · {{ tx(c.summary) }} · {{ l('المتبقي', 'remaining') }} {{ num(c.remaining) }} {{ t('donate.currency') }}</option>
            </select>
            <p v-if="err('caseCode')" id="e-case" class="err">{{ err('caseCode') }}</p>
            <p id="h-case" class="hint">{{ l('حالات اعتمدتها لجنة الحالات في المؤسسة. لا تُنشر أسماء المرضى أو صورهم.', 'Cases approved by the Foundation’s case committee. Patients’ names and photos are never published.') }}</p>
          </div>

          <div v-if="v.purpose === 'tribute'" class="sub grid-2">
            <div class="seg wide" role="radiogroup" :aria-label="l('نوع الإهداء', 'Kind of tribute')">
              <label :class="{ on: v.tributeKind === 'honour' }"><input v-model="v.tributeKind" type="radio" value="honour" class="visually-hidden" />{{ l('إهداء', 'In honour') }}</label>
              <label :class="{ on: v.tributeKind === 'memory' }"><input v-model="v.tributeKind" type="radio" value="memory" class="visually-hidden" />{{ l('ذكرى', 'In memory') }}</label>
            </div>
            <div>
              <label for="d-tributeName" class="lbl">{{ l('اسم الشخص', 'Their name') }}</label>
              <input id="d-tributeName" v-model="v.tributeName" class="field" :aria-invalid="!!err('tributeName')" :aria-describedby="err('tributeName') ? 'e-tn' : undefined" />
              <p v-if="err('tributeName')" id="e-tn" class="err">{{ err('tributeName') }}</p>
            </div>
            <div>
              <label for="d-tn" class="lbl">{{ l('أرسل البطاقة إلى (هاتف أو بريد)', 'Send the card to (phone or email)') }} <span class="opt">{{ t('form.optional') }}</span></label>
              <input id="d-tn" v-model="v.tributeNotify" class="field" dir="ltr" />
            </div>
            <div class="wide">
              <label for="d-tm" class="lbl">{{ l('رسالتك على البطاقة', 'Your message on the card') }} <span class="opt">{{ t('form.optional') }}</span></label>
              <textarea id="d-tm" v-model="v.tributeMessage" class="field" rows="2" />
              <p class="hint">{{ l('لا يظهر مبلغ التبرع على البطاقة.', 'The amount never appears on the card.') }}</p>
            </div>
          </div>
        </fieldset>

        <!-- Donor -->
        <fieldset class="stone stone--alt part">
          <legend class="part-title">{{ app ? l('بياناتك', 'Your details') : l('بيانات المتبرّع', 'Donor details') }}</legend>
          <p v-if="!app" class="hint donor-note">{{ l('نستخدم بريدك الإلكتروني لإرسال إيصال التبرّع.', 'We use your email address to send your donation receipt.') }}</p>
          <label class="check">
            <input v-model="v.anonymous" type="checkbox" />
            <span>{{ l('تبرّع دون اسم. يظهر الإيصال باسم «فاعل خير».', 'Give anonymously. The receipt reads “Anonymous donor”.') }}</span>
          </label>
          <div class="grid-2 mt-4">
            <div v-if="!v.anonymous">
              <label for="d-name" class="lbl">{{ app ? t('form.name') : l('الاسم الأول', 'First name') }}</label>
              <input id="d-name" v-model="v.name" class="field" autocomplete="name" :aria-invalid="!!err('name')" :aria-describedby="err('name') ? 'e-name' : undefined" />
              <p v-if="err('name')" id="e-name" class="err">{{ err('name') }}</p>
            </div>
            <div v-if="!app && !v.anonymous">
              <label for="d-surname" class="lbl">{{ l('اسم العائلة', 'Last name') }}</label>
              <input id="d-surname" v-model="v.surname" class="field" autocomplete="family-name" />
            </div>
            <div>
              <label for="d-phone" class="lbl">{{ t('form.phone') }} <span v-if="v.anonymous && !major && v.frequency !== 'monthly'" class="opt">{{ t('form.optional') }}</span></label>
              <input id="d-phone" v-model="v.phone" class="field" type="tel" dir="ltr" autocomplete="tel" placeholder="07X XXX XXXX" :aria-invalid="!!err('phone')" :aria-describedby="err('phone') ? 'e-phone' : undefined" />
              <p v-if="err('phone')" id="e-phone" class="err">{{ err('phone') }}</p>
            </div>
            <div>
              <label for="d-email" class="lbl">{{ t('form.email') }} <span class="opt">{{ t('form.optional') }}</span></label>
              <input id="d-email" v-model="v.email" class="field" type="email" dir="ltr" autocomplete="email" :aria-invalid="!!err('email')" :aria-describedby="err('email') ? 'e-email' : undefined" />
              <p v-if="err('email')" id="e-email" class="err">{{ err('email') }}</p>
            </div>
          </div>
          <label v-if="!v.anonymous" class="check mt-4">
            <input v-model="v.tax" type="checkbox" />
            <span>{{ l('أحتاج إيصالاً لأغراض الإعفاء الضريبي', 'I need a receipt for tax exemption') }}</span>
          </label>
          <div v-if="v.tax" class="mt-3 max-w-[20rem]">
            <label for="d-taxId" class="lbl">{{ l('الرقم الوطني أو الرقم الضريبي', 'National ID or tax number') }}</label>
            <input id="d-taxId" v-model="v.taxId" class="field" inputmode="numeric" dir="ltr" :aria-invalid="!!err('taxId')" :aria-describedby="err('taxId') ? 'e-tax' : undefined" />
            <p v-if="err('taxId')" id="e-tax" class="err">{{ err('taxId') }}</p>
          </div>
        </fieldset>

        <!-- Payment -->
        <fieldset v-if="!major" class="stone part">
          <legend class="part-title">{{ l('طريقة الدفع', 'How to pay') }}</legend>
          <div class="methods">
            <label v-for="m in methods" :key="m.id" class="method" :class="{ on: v.method === m.id, off: v.frequency === 'monthly' && m.id !== 'card' }">
              <input v-model="v.method" type="radio" name="method" :value="m.id" :disabled="v.frequency === 'monthly' && m.id !== 'card'" />
              <span>
                <strong class="block" dir="auto">{{ m.title }}</strong>
                <span class="block text-[15px] leading-6 text-ink-700">{{ m.text }}</span>
              </span>
            </label>
          </div>
        </fieldset>

        <div v-if="majorRef" class="stone stone--sun part" role="status">
          <p class="text-[1.35rem] font-bold">{{ l('وصل طلبك', 'Request received') }}</p>
          <p class="mt-1 text-ink-700">{{ l('حُفظ طلب التواصل في الديمو برقم', 'The demo saved your callback request as') }} <bdi class="font-bold">{{ majorRef }}</bdi></p>
          <RouterLink :to="to(`track?ref=${majorRef}`)" class="btn btn-ink mt-4">{{ l('تابع الطلب', 'Track request') }}</RouterLink>
        </div>
      </div>

      <!-- Summary -->
      <aside class="aside">
        <div class="stone stone--pale summary">
          <h2 class="text-[1.35rem] font-bold">{{ app ? l('ملخص التبرع', 'Your gift') : l('ملخص التبرّع', 'Donation summary') }}</h2>
          <p class="total">
            <strong class="font-display">{{ amount >= 1 ? price(amount) : '—' }}</strong>
            <span>{{ t('donate.currency') }}<template v-if="v.frequency === 'monthly'"> {{ l('شهرياً', 'monthly') }}</template></span>
          </p>
          <dl class="facts">
            <div><dt>{{ t('donate.purpose') }}</dt><dd>{{ t(`donate.purposes.${v.purpose}`) }}<template v-if="v.caseCode && v.purpose === 'case'"> · {{ v.caseCode }}</template></dd></div>
            <div v-if="campaign"><dt>{{ l('الحملة', 'Campaign') }}</dt><dd>{{ tx(campaign.title) }}</dd></div>
            <div v-if="!major"><dt>{{ l('الدفع', 'Payment') }}</dt><dd>{{ t(`tx.method.${v.method}`) }}</dd></div>
          </dl>
          <button type="submit" class="btn btn-sun w-full" :disabled="busy || !!majorRef">
            <HeartHandshake :size="18" aria-hidden="true" />
            {{ busy ? l('جارٍ التحويل…', 'Taking you there…') : major ? l('اطلب التواصل', 'Request a call') : !app ? l('المتابعة للمراجعة والدفع', 'Continue to review and payment') : v.method === 'card' ? l('تابع إلى بوابة الدفع', 'Continue to the gateway') : l('أصدر رقم الدفع', 'Get the payment reference') }}
          </button>
          <RouterLink v-if="!app && campaign" :to="to('campaigns')" class="link checkout-change">{{ l('تغيير الحملة', 'Change campaign') }}</RouterLink>
          <p v-if="!app" class="hint">{{ l('لن يتم خصم أي مبلغ في هذه الخطوة. ستراجع التفاصيل قبل الدفع.', 'Nothing is charged at this step. You’ll review the details before paying.') }}</p>
          <p v-if="submitError" role="alert" class="err">{{ submitError }}</p>
          <ol class="after">
            <li>{{ l('تدفع عبر القناة التي اخترتها.', 'You pay through the channel you chose.') }}</li>
            <li>{{ l('يُرحَّل التبرع إلى نظام ERP للمؤسسة.', 'The gift is posted to the Foundation’s ERP.') }}</li>
            <li>{{ l('يصلك الإيصال الرسمي برسالة نصية، ويبقى في حسابك.', 'Your official receipt arrives by text and stays in your account.') }}</li>
          </ol>
        </div>
      </aside>
    </form>
  </section>
  </div>
</template>

<style scoped>
.body {
  margin-top: clamp(28px, 4vw, 48px);
}
.courses {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
  align-items: start;
}
.main,
.aside {
  grid-column: 1 / -1;
}
.main {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
@container flow (width >= 64rem) {
  .main {
    grid-column: span 8;
  }
  .aside {
    grid-column: span 4;
    position: sticky;
    top: 16px;
  }
}
.part {
  padding: clamp(22px, 3vw, 34px);
  min-width: 0;
}
.part-title {
  float: inline-start;
  width: 100%;
  margin-bottom: 14px;
  font-size: 1.35rem;
  font-weight: 700;
}
.part-title + * {
  clear: both;
}
.lbl {
  display: block;
  margin-bottom: 6px;
  font-size: 15px;
  font-weight: 600;
}
.opt {
  font-weight: 500;
  color: var(--color-ink-500);
}
.hint {
  margin-top: 8px;
  font-size: 15px;
  line-height: 1.7;
  color: var(--color-ink-700);
}
.hint.strong {
  font-weight: 600;
  color: var(--color-ink-900);
}
.err {
  margin-top: 6px;
  font-size: 15px;
  font-weight: 600;
  color: var(--color-err-700);
}
.field[aria-invalid='true'] {
  border-color: var(--color-err-700);
}
.seg {
  display: inline-flex;
  max-width: 100%;
  gap: 8px;
  margin-bottom: 14px;
}
.seg label {
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-10);
  background: white;
  text-align: center;
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 16px;
  font-weight: 600;
  cursor: pointer;
  color: var(--color-ink-700);
}
.seg label.on {
  background: var(--color-kh-sky);
  border-color: var(--color-kh-primary);
  color: var(--color-ink-900);
}
.seg label:has(:focus-visible),
.amt:has(:focus-visible),
.method:has(:focus-visible) {
  outline: 2.5px solid var(--color-brand-600);
  outline-offset: 2px;
}
.amounts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
@container flow (width >= 40rem) {
  .amounts {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}
.amt {
  border-radius: var(--radius-kh-10);
  display: grid;
  place-items: center;
  min-height: 50px;
  background: white;
  border: 1px solid var(--color-stone-400);
  font-weight: 700;
  font-size: 16.5px;
  cursor: pointer;
}
.amt.on {
  background: var(--color-kh-sky);
  border-color: var(--color-kh-primary);
  color: var(--color-kh-ink);
}
.campaign {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
  padding: 8px 8px 8px 14px;
  padding-inline-start: 14px;
  background: white;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-10);
}
.drop {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
}
.sub {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--color-stone-400);
}
.grid-2 {
  display: grid;
  gap: 14px;
}
@container flow (width >= 40rem) {
  .grid-2 {
    grid-template-columns: 1fr 1fr;
  }
  .grid-2 .wide {
    grid-column: 1 / -1;
  }
}
.seg.wide {
  justify-self: start;
  margin-bottom: 0;
}
.zakat {
  display: grid;
  gap: 12px;
  margin-top: 8px;
}
@container flow (width >= 40rem) {
  .zakat {
    grid-template-columns: 1fr 1fr;
  }
}
.zakat-act {
  display: flex;
  align-items: end;
}
.zakat-out {
  grid-column: 1 / -1;
  padding: 14px 16px;
  background: white;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-10);
}
.check {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 15px;
  line-height: 1.6;
}
.check input {
  flex: none;
  width: 20px;
  height: 20px;
  margin-top: 3px;
}
.methods {
  display: grid;
  gap: 8px;
}
.method {
  border-radius: var(--radius-kh-12);
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  background: white;
  border: 1px solid var(--color-stone-400);
  cursor: pointer;
}
.method input {
  flex: none;
  width: 20px;
  height: 20px;
  margin-top: 3px;
}
.method.on {
  border-color: var(--color-kh-primary);
  background: var(--color-kh-fog);
}
.method.off {
  opacity: 0.55;
  cursor: not-allowed;
}
.summary {
  padding: 24px;
}
.total {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 8px 0 12px;
}
.total strong {
  font-size: 2.6rem;
  line-height: 1.1;
}
.total span {
  font-weight: 700;
}
.facts {
  display: grid;
  gap: 8px;
  margin-bottom: 18px;
  padding-top: 12px;
  border-top: 1px solid var(--color-stone-300);
  font-size: 15px;
}
.facts div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.facts dt {
  color: var(--color-stone-800);
  font-weight: 600;
}
.facts dd {
  font-weight: 600;
  text-align: end;
}
.after {
  margin-top: 16px;
  padding-inline-start: 18px;
  list-style: decimal;
  font-size: 13px;
  line-height: 1.7;
  color: var(--color-ink-700);
}

.checkout-page { background: var(--color-kh-fog); }
.checkout-body { margin-block-start: 0; padding-block: 28px 46px; }
.checkout-heading { margin-block-end: 14px; }
.checkout-change { display: inline-block; padding-block: 8px; }
.checkout-page .lbl { color: var(--color-kh-ink); }
.checkout-page .donor-note { margin-block-end: 12px; }
</style>
