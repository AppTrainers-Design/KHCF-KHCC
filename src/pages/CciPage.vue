
<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Plus, Trash2, ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { useServiceError } from '@/composables/useServiceError'
import { erp, type Quote } from '@/services/erp'
import { useFlows } from '@/services/flows'
import type { Member } from '@/stores/usePolicies'
import type { PayMethod } from '@/stores/useTransactions'
import KhCciLanding from '@/components/kh/KhCciLanding.vue'
import KhPageFaq from '@/components/kh/KhPageFaq.vue'
import PageHero from '@/components/page/PageHero.vue'
import RelatedLinks from '@/components/page/RelatedLinks.vue'

/**
 * Cancer Care Insurance: who to cover, a price from the ERP, the holder's details, then payment.
 * The browser never prices anything; the quote, the policy number and the activation all come from
 * the ERP, and cover starts only once payment is confirmed.
 */
const router = useRouter()
const { l, num, price, isAr } = useLocalized()
const { to, channel, app } = useDoor()
const { start, pay } = useFlows()
const explain = useServiceError()
useTitle(() => l('تأمين CCI', 'CCI cover'))

type Row = { relation: Member['relation']; age: string; name: string }
const rows = reactive<Row[]>([{ relation: 'self', age: '', name: '' }])
const step = ref<'members' | 'holder'>('members')
const quote = ref<Quote | null>(null)
const quoteHeading = ref<HTMLElement | null>(null)
const holderHeading = ref<HTMLElement | null>(null)
const error = ref('')
const busy = ref(false)
const rel = (r: Member['relation']) => ({ self: l('المشترك', 'Holder'), spouse: l('الزوج/الزوجة', 'Spouse'), child: l('ابن/ابنة', 'Child'), parent: l('أب/أم', 'Parent') })[r]

const ageErr = computed(() => rows.some((r) => !/^\d{1,3}$/.test(r.age.trim()) || Number(r.age) > 120))
function add() {
  if (rows.length < 8) rows.push({ relation: 'child', age: '', name: '' })
  quote.value = null
}
function remove(i: number) {
  rows.splice(i, 1)
  quote.value = null
}

const triedQuote = ref(false)
async function getQuote() {
  if (busy.value) return
  triedQuote.value = true
  error.value = ''
  if (ageErr.value) return
  busy.value = true
  try {
    quote.value = await erp.quoteCci(rows.map((r) => ({ name: r.name, relation: r.relation, age: Number(r.age) })), { channel: channel.value })
    await nextTick()
    quoteHeading.value?.focus()
  } catch (e) {
    quote.value = null
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}

async function showHolder() {
  step.value = 'holder'
  await nextTick()
  holderHeading.value?.focus()
}

const h = reactive({ name: '', nationalId: '', phone: '', email: '', consent: false, method: 'card' as PayMethod })
const triedHolder = ref(false)
const hErrors = computed(() => {
  const e: Record<string, string> = {}
  if (h.name.trim().length < 2) e.name = l('اكتب اسم المشترك.', 'Enter the holder’s name.')
  if (!/^\d{10}$/.test(h.nationalId.trim())) e.nationalId = l('الرقم الوطني 10 أرقام.', 'The national ID has 10 digits.')
  if (!/^\+?\d[\d\s-]{6,16}$/.test(h.phone.trim())) e.phone = l('اكتب رقم هاتف صحيحاً.', 'Enter a valid phone number.')
  if (h.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(h.email.trim())) e.email = l('اكتب بريداً صحيحاً أو اتركه فارغاً.', 'Enter a valid email or leave it blank.')
  rows.forEach((r, i) => {
    if (i > 0 && r.name.trim().length < 2) e[`m${i}`] = l('اكتب اسم الفرد.', 'Enter this person’s name.')
  })
  if (!h.consent) e.consent = l('نحتاج موافقتك على شروط الاشتراك.', 'We need your agreement to the terms.')
  return e
})
const he = (k: string) => (triedHolder.value ? hErrors.value[k] : undefined)

async function enrol() {
  if (busy.value) return
  triedHolder.value = true
  const first = Object.keys(hErrors.value)[0]
  if (first) {
    await nextTick()
    document.getElementById(`c-${first}`)?.focus()
    return
  }
  if (!quote.value) return
  busy.value = true
  error.value = ''
  try {
    rows[0].name = h.name.trim()
    const q: Quote = { ...quote.value, lines: quote.value.lines.map((line, i) => ({ ...line, name: rows[i].name.trim() })) }
    const holder = { name: h.name.trim(), nationalId: h.nationalId.trim(), phone: h.phone.trim(), email: h.email.trim() }
    const { policyNo } = await erp.enrollCci(q, holder, { channel: channel.value })
    const tx = start({ type: 'cci-new', amount: q.total, channel: channel.value, payer: { name: holder.name, phone: holder.phone, email: holder.email }, policyNo })
    await pay(tx.ref, h.method)
    await router.push(to(`pay/${tx.ref}`))
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
const quotePanel = ref<HTMLElement>()
const quoteOpen = ref(false)
async function showQuote() {
  quoteOpen.value = true
  await nextTick()
  quotePanel.value?.focus()
}
const webFaq = [
  { label: { ar: 'كيف أعرف تكلفة الاشتراك؟', en: 'How much does membership cost?' }, path: 'cci/individuals', action: { ar: 'تغطية الأفراد', en: 'Individual cover' } },
  { label: { ar: 'ما الفرق بين الاشتراك الفردي والجماعي؟', en: 'What is the difference between individual and group membership?' }, path: 'cci/companies', action: { ar: 'تغطية الشركات', en: 'Corporate cover' } },
  { label: { ar: 'كيف أتابع طلب التجديد؟', en: 'How can I track my renewal?' }, path: 'track', action: { ar: 'متابعة الطلب', en: 'Track your request' } },
]
const arrow = () => (isAr.value ? ArrowLeft : ArrowRight)
const title = { ar: 'تأمين رعاية مرضى السرطان CCI', en: 'Cancer Care Insurance (CCI)' }
const lede = {
  ar: 'جرّب عرض السعر لك ولعائلتك من نظام ERP المحاكى. يظهر الاشتراك نشطاً بعد تأكيد الدفع.',
  en: 'Try getting a quote for your family from the simulated ERP. The policy becomes active after payment confirmation.',
}
const faq = computed(() => [
  { q: l('من يمكنه تجربة اشتراك جديد؟', 'Who can try a new enrolment?'), a: l('يحاكي الديمو اشتراكاً لغاية عمر 69 سنة، من فرد واحد إلى ثمانية أفراد.', 'The demo allows new enrolment up to age 69 for one to eight people.') },
  { q: l('متى يظهر الاشتراك نشطاً؟', 'When does the policy become active?'), a: l('بعد تأكيد الدفع ومعالجة الاشتراك في ERP.', 'After payment is confirmed and the ERP processes the policy.') },
  { q: l('كيف يُحسب السعر؟', 'How is the price set?'), a: l('حسب عمر كل فرد في جدول ERP التجريبي، مع خصم للعائلات من ثلاثة أفراد فأكثر.', 'The sample ERP price list uses each person’s age and applies a discount to families of three or more.') },
])
</script>

<template>
  <div :class="{ 'kh kh-main-page checkout-page web-cci': !app }">
  <PageHero v-if="app" :title="title" :lede="lede" />
  <KhCciLanding v-else @quote="showQuote" />
  <section v-show="app || quoteOpen" ref="quotePanel" tabindex="-1" :class="app ? 'container-page body' : 'kh-main-container body'">
    <div class="courses">
      <div class="main">
        <!-- Step 1: who to cover -->
        <form class="stone stone--sun part" aria-labelledby="c-step1" @submit.prevent="getQuote">
          <h2 id="c-step1" class="part-title"><span class="n font-display carved">{{ num(1) }}</span>{{ l('من تريد أن تغطي؟', 'Who do you want to cover?') }}</h2>
          <div class="rows">
            <div v-for="(r, i) in rows" :key="i" class="row">
              <div>
                <label :for="`c-rel-${i}`" class="lbl">{{ l('الصلة', 'Relation') }}</label>
                <select :id="`c-rel-${i}`" v-model="r.relation" class="field" :disabled="i === 0 || busy" @change="quote = null">
                  <option v-for="x in (['self', 'spouse', 'child', 'parent'] as const)" :key="x" :value="x" :disabled="x === 'self' && i > 0">{{ rel(x) }}</option>
                </select>
              </div>
              <div>
                <label :for="`c-age-${i}`" class="lbl">{{ l('العمر', 'Age') }}</label>
                <input :id="`c-age-${i}`" v-model="r.age" class="field" inputmode="numeric" dir="ltr" :readonly="busy" :aria-invalid="triedQuote && (!/^\d{1,3}$/.test(r.age.trim()) || Number(r.age) > 120)" @input="quote = null" />
              </div>
              <button v-if="i > 0" type="button" class="rm" :disabled="busy" :aria-label="l('احذف هذا الفرد', 'Remove this person')" @click="remove(i)"><Trash2 :size="18" aria-hidden="true" /></button>
            </div>
          </div>
          <p v-if="triedQuote && ageErr" class="err">{{ l('اكتب عمراً صحيحاً لكل فرد.', 'Enter a valid age for each person.') }}</p>
          <div class="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" class="btn btn-line" :disabled="rows.length >= 8 || busy" @click="add"><Plus :size="18" aria-hidden="true" />{{ l('أضف فرداً', 'Add a person') }}</button>
            <button type="submit" class="btn btn-ink" :disabled="busy">{{ busy && !quote ? l('يحسب نظام ERP…', 'ERP is pricing…') : l('احسب السعر', 'Get the price') }}</button>
          </div>
          <p v-if="error && step === 'members'" class="err" role="alert">{{ error }}</p>

          <div v-if="quote" class="quote">
            <h3 ref="quoteHeading" tabindex="-1" class="font-bold">{{ l('عرض السعر من ERP', 'ERP quote') }}</h3>
            <table>
              <thead><tr><th scope="col">{{ l('الفرد', 'Person') }}</th><th scope="col">{{ l('العمر', 'Age') }}</th><th scope="col" class="num">{{ l('القسط السنوي', 'Yearly premium') }}</th></tr></thead>
              <tbody>
                <tr v-for="(line, i) in quote.lines" :key="i"><td>{{ rel(line.relation) }}</td><td>{{ num(line.age) }}</td><td class="num" dir="ltr">{{ price(line.premium) }}</td></tr>
              </tbody>
              <tfoot>
                <tr v-if="quote.discount"><td colspan="2">{{ l('خصم العائلة', 'Family discount') }}</td><td class="num" dir="ltr">−{{ price(quote.discount) }}</td></tr>
                <tr class="total"><td colspan="2">{{ l('المجموع السنوي', 'Yearly total') }}</td><td class="num" dir="ltr">{{ price(quote.total) }} JOD</td></tr>
              </tfoot>
            </table>
            <p class="meta" dir="ltr">ERP · {{ quote.priceList }} · {{ quote.quoteId }}</p>
            <p class="text-[13px] text-ink-700">{{ l('السعر صادر من نظام ERP ومعروض كما هو، وصالح 24 ساعة. الأسعار في هذا النموذج توضيحية.', 'The price is issued by the ERP and shown as is, valid for 24 hours. Prices in this demo are illustrative.') }}</p>
            <button v-if="step === 'members'" type="button" class="btn btn-sun mt-4" @click="showHolder">{{ l('تابع إلى بيانات المشترك', 'Continue to your details') }}<component :is="arrow()" :size="18" aria-hidden="true" /></button>
          </div>
        </form>

        <!-- Step 2: holder and payment -->
        <form v-if="step === 'holder' && quote" class="stone part" aria-labelledby="c-step2" novalidate @submit.prevent="enrol">
          <h2 id="c-step2" ref="holderHeading" tabindex="-1" class="part-title"><span class="n font-display carved">{{ num(2) }}</span>{{ l('بيانات المشترك والدفع', 'Your details and payment') }}</h2>
          <div class="grid-2">
            <div>
              <label for="c-name" class="lbl">{{ l('اسم المشترك الكامل', 'Holder’s full name') }}</label>
              <input id="c-name" v-model="h.name" class="field" autocomplete="name" :aria-invalid="!!he('name')" />
              <p v-if="he('name')" class="err">{{ he('name') }}</p>
            </div>
            <div>
              <label for="c-nationalId" class="lbl">{{ l('الرقم الوطني', 'National ID') }}</label>
              <input id="c-nationalId" v-model="h.nationalId" class="field" inputmode="numeric" dir="ltr" :aria-invalid="!!he('nationalId')" />
              <p v-if="he('nationalId')" class="err">{{ he('nationalId') }}</p>
            </div>
            <div>
              <label for="c-phone" class="lbl">{{ l('رقم الهاتف', 'Phone number') }}</label>
              <input id="c-phone" v-model="h.phone" class="field" type="tel" dir="ltr" autocomplete="tel" placeholder="07X XXX XXXX" :aria-invalid="!!he('phone')" />
              <p v-if="he('phone')" class="err">{{ he('phone') }}</p>
            </div>
            <div>
              <label for="c-email" class="lbl">{{ l('البريد الإلكتروني', 'Email') }} <span class="opt">{{ l('(اختياري)', '(optional)') }}</span></label>
              <input id="c-email" v-model="h.email" class="field" type="email" dir="ltr" autocomplete="email" :aria-invalid="!!he('email')" />
              <p v-if="he('email')" class="err">{{ he('email') }}</p>
            </div>
            <template v-for="(r, i) in rows" :key="i">
              <div v-if="i > 0">
                <label :for="`c-m${i}`" class="lbl">{{ l('اسم', 'Name of') }} {{ rel(r.relation) }} ({{ num(Number(r.age)) }})</label>
                <input :id="`c-m${i}`" v-model="r.name" class="field" :aria-invalid="!!he(`m${i}`)" />
                <p v-if="he(`m${i}`)" class="err">{{ he(`m${i}`) }}</p>
              </div>
            </template>
          </div>
          <fieldset class="mt-5">
            <legend class="lbl">{{ l('طريقة الدفع', 'How to pay') }}</legend>
            <div class="methods">
              <label v-for="m in (['card', 'efawateercom', 'cliq'] as const)" :key="m" class="method" :class="{ on: h.method === m }">
                <input v-model="h.method" type="radio" name="cci-method" :value="m" />
                <span dir="auto">{{ { card: l('بطاقة عبر بوابة الدفع', 'Card via the gateway'), efawateercom: 'eFAWATEERCOM', cliq: 'CliQ' }[m] }}</span>
              </label>
            </div>
          </fieldset>
          <label class="check mt-5">
            <input id="c-consent" v-model="h.consent" type="checkbox" :aria-invalid="!!he('consent')" />
            <span>{{ l('قرأت شروط الاشتراك وأوافق عليها، وأقرّ بصحة البيانات.', 'I have read and accept the terms, and confirm these details are correct.') }}</span>
          </label>
          <p v-if="he('consent')" class="err">{{ he('consent') }}</p>
          <p v-if="error && step === 'holder'" class="err" role="alert">{{ error }}</p>
          <div class="mt-5 flex flex-wrap gap-3">
            <button type="submit" class="btn btn-sun" :disabled="busy">{{ busy ? l('يسجّل نظام ERP الطلب…', 'ERP is registering…') : l(`اشترك وادفع ${price(quote.total)} د.أ`, `Subscribe and pay JOD ${price(quote.total)}`) }}</button>
            <button type="button" class="btn btn-line" :disabled="busy" @click="step = 'members'">{{ l('عدّل الأفراد', 'Change the people') }}</button>
          </div>
        </form>
      </div>

      <aside class="aside">
        <div class="stone stone--alt act">
          <h2 class="text-[1.15rem] font-bold">{{ l('مشترك من قبل؟', 'Already covered?') }}</h2>
          <p class="mt-1 text-[15px] leading-6 text-ink-700">{{ l('جدّد اشتراكك برقمه ورقم هاتفك.', 'Renew with your policy number and phone.') }}</p>
          <RouterLink :to="to('cci/renew')" class="btn btn-ink mt-3">{{ l('جدّد اشتراكك', 'Renew') }}</RouterLink>
        </div>
        <div class="stone stone--pale faq">
          <h2 class="text-[1.15rem] font-bold">{{ l('أسئلة شائعة', 'Questions') }}</h2>
          <details v-for="(f, i) in faq" :key="i">
            <summary>{{ f.q }}</summary>
            <p>{{ f.a }}</p>
          </details>
        </div>
        <RelatedLinks :paths="['cci/complaint', 'get-involved/corporate', 'news/cci-faq']" />
      </aside>
    </div>
  </section>
  <KhPageFaq v-if="!app" :questions="webFaq" />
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
  }
}
.part {
  padding: clamp(22px, 3vw, 34px);
}
.part-title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  font-size: 1.35rem;
  font-weight: 700;
}
.n {
  font-size: 2.1rem;
  line-height: 1;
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
.err {
  margin-top: 6px;
  font-size: 15px;
  font-weight: 600;
  color: var(--color-err-700);
}
.field[aria-invalid='true'] {
  border-color: var(--color-err-700);
}
.rows {
  display: grid;
  gap: 10px;
}
.row {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) 44px;
  gap: 10px;
  align-items: end;
}
.rm {
  display: grid;
  place-items: center;
  width: 44px;
  height: 46px;
  color: var(--color-ink-700);
}
.quote {
  margin-top: 20px;
  padding: 18px;
  background: var(--color-stone-50);
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-12);
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
}
th {
  padding: 6px 0;
  font-size: 13px;
  font-weight: 700;
  color: var(--color-stone-800);
  text-align: start;
  border-bottom: 1px solid var(--color-stone-400);
}
td {
  padding: 8px 0;
  border-bottom: 1px solid var(--color-stone-300);
  font-weight: 600;
}
.num {
  text-align: end;
  font-variant-numeric: tabular-nums;
}
.total td {
  font-size: 1.15rem;
  font-weight: 700;
  border-bottom: 0;
}
.meta {
  margin: 8px 0 4px;
  font-family: ui-monospace, monospace;
  font-size: 12.5px;
  color: var(--color-ink-700);
  text-align: start;
  unicode-bidi: plaintext;
}
.grid-2 {
  display: grid;
  gap: 14px;
}
@container flow (width >= 40rem) {
  .grid-2 {
    grid-template-columns: 1fr 1fr;
  }
}
.methods {
  display: grid;
  gap: 8px;
}
@container flow (width >= 40rem) {
  .methods {
    grid-template-columns: repeat(3, 1fr);
  }
}
.method {
  border-radius: var(--radius-kh-12);
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 10px 14px;
  background: white;
  border: 1px solid var(--color-stone-400);
  font-weight: 600;
  cursor: pointer;
}
.method.on {
  border-color: var(--color-kh-primary);
  background: var(--color-kh-fog);
}
.method input,
.check input {
  flex: none;
  width: 20px;
  height: 20px;
}
.check {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 15px;
  line-height: 1.6;
}
.check input {
  margin-top: 3px;
}
.act,
.faq {
  padding: 22px;
}
.faq details {
  border-bottom: 1px solid var(--color-stone-300);
}
.faq summary {
  display: flex;
  align-items: center;
  min-height: 48px;
  font-weight: 700;
  cursor: pointer;
}
.faq details p {
  padding-bottom: 12px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--color-ink-700);
}

.web-cci { background: #fff; }
.web-cci .body { padding-block: 40px; margin-block: 0; scroll-margin-block-start: 110px; }
</style>
