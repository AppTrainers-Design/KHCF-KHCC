<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHero from '@/components/page/PageHero.vue'
import RelatedLinks from '@/components/page/RelatedLinks.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { useTitle } from '@/composables/useTitle'
import { erp } from '@/services/erp'
import { useFlows } from '@/services/flows'
import { accountPhone, useIdentity } from '@/services/identity'
import type { PayMethod } from '@/stores/useTransactions'

const route = useRoute()
const router = useRouter()
const { l, t, tx, price, date } = useLocalized()
const { to, channel } = useDoor()
const explain = useServiceError()
const { start, pay } = useFlows()
const { session } = useIdentity()
const title = { ar: 'جدّد اشتراك CCI', en: 'Renew CCI cover' }
useTitle(() => tx(title))

const policyNo = ref(typeof route.query.policy === 'string' ? route.query.policy : '')
const phone = ref(session.value?.phone ?? '')
const quote = ref<Awaited<ReturnType<typeof erp.renewalQuote>> | null>(null)
const quoteHeading = ref<HTMLElement | null>(null)
const methods = ['card', 'efawateercom', 'cliq'] as const
const method = ref<PayMethod>('card')
const error = ref('')
const busy = ref(false)

watch([policyNo, phone], () => {
  quote.value = null
  error.value = ''
})

async function lookup() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  quote.value = null
  try {
    quote.value = await erp.renewalQuote(policyNo.value.trim().toUpperCase(), accountPhone(phone.value), { channel: channel.value })
    await nextTick()
    quoteHeading.value?.focus()
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}

async function renew() {
  const result = quote.value
  if (busy.value || !result) return
  if (Date.parse(result.quote.validUntil) <= Date.now()) {
    quote.value = null
    error.value = l('انتهت صلاحية عرض السعر. اطلب سعراً جديداً.', 'The quote has expired. Request a new price.')
    return
  }
  busy.value = true
  error.value = ''
  try {
    const { policy, quote } = result
    const { name, phone, email } = policy.holder
    const entry = start({ type: 'cci-renew', policyNo: policy.policyNo, payer: { name, phone, email }, amount: quote.total, channel: channel.value })
    await pay(entry.ref, method.value)
    await router.push(to(`pay/${entry.ref}`))
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <PageHero
    :title="title"
    :lede="{ ar: 'أدخل رقم الاشتراك والهاتف المسجّل لعرض سعر التجديد من نظام ERP.', en: 'Enter your policy number and registered phone to get a renewal quote from the ERP.' }"
  />
  <div class="container-page renewal">
    <section class="stone part" aria-labelledby="renew-heading">
      <h2 id="renew-heading" class="text-[1.35rem] font-bold">{{ l('بيانات الاشتراك', 'Policy details') }}</h2>
      <form class="mt-4" @submit.prevent="lookup">
        <div class="fields">
          <div>
            <label for="renew-number">{{ l('رقم الاشتراك', 'Policy number') }}</label>
            <input id="renew-number" v-model="policyNo" class="field" placeholder="P-2025-004812" dir="ltr" required :disabled="busy" />
          </div>
          <div>
            <label for="renew-phone">{{ t('form.phone') }}</label>
            <input id="renew-phone" v-model="phone" class="field" placeholder="0790000001" dir="ltr" type="tel" required :disabled="busy" />
          </div>
        </div>
        <button type="submit" class="btn btn-ink mt-4" :disabled="busy">{{ l('اعرض سعر التجديد', 'Get renewal quote') }}</button>
        <p class="mt-3 text-sm text-ink-700">
          {{ l('بيانات للتجربة', 'Sample details') }}
          <bdi>P-2025-004812</bdi> · <bdi>0790000001</bdi>
        </p>
      </form>
      <p v-if="error" role="alert" class="mt-3 font-semibold text-err-700">{{ error }}</p>

      <form v-if="quote" class="quote" @submit.prevent="renew">
        <h3 ref="quoteHeading" tabindex="-1" class="text-lg font-bold">{{ l('عرض التجديد من ERP', 'ERP renewal quote') }}</h3>
        <dl class="mt-3 grid gap-2">
          <div v-if="quote.policy.end" class="flex flex-wrap justify-between gap-2">
            <dt>{{ l('نهاية التغطية الحالية', 'Current coverage ends') }}</dt>
            <dd>{{ date(quote.policy.end, { dateStyle: 'medium' }) }}</dd>
          </div>
          <div class="flex flex-wrap justify-between gap-2">
            <dt class="font-semibold">{{ l('قسط التجديد السنوي', 'Annual renewal premium') }}</dt>
            <dd class="text-xl font-bold" dir="ltr">{{ price(quote.quote.total) }} JOD</dd>
          </div>
        </dl>
        <p class="mt-2 text-sm text-ink-700"><bdi>{{ quote.quote.quoteId }} · {{ quote.quote.priceList }}</bdi></p>
        <label for="renew-method" class="mt-4">{{ l('طريقة الدفع', 'Payment method') }}</label>
        <select id="renew-method" v-model="method" class="field" :disabled="busy">
          <option v-for="item in methods" :key="item" :value="item">{{ t(`tx.method.${item}`) }}</option>
        </select>
        <button type="submit" class="btn btn-sun mt-4" :disabled="busy">{{ l('تابع إلى الدفع', 'Continue to payment') }}</button>
      </form>
    </section>
    <RelatedLinks :paths="['cci', 'cci/complaint', 'account']" />
  </div>
</template>

<style scoped>
.renewal {
  display: grid;
  align-items: start;
  gap: 10px;
  margin-top: clamp(28px, 4vw, 48px);
}
.part {
  min-width: 0;
  padding: clamp(22px, 3vw, 34px);
}
.fields {
  display: grid;
  gap: 14px;
}
label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
}
.quote {
  margin-top: 22px;
  padding-top: 20px;
  border-top: 1px solid var(--color-stone-400);
}
@container flow (width >= 40rem) {
  .fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@container flow (width >= 64rem) {
  .renewal { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
}
</style>
