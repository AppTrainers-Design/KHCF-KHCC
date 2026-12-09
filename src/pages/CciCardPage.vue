<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '@/components/page/PageHero.vue'
import QrCode from '@/components/ui/QrCode.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { useTitle } from '@/composables/useTitle'
import { erp } from '@/services/erp'
import { accountPhone, useIdentity } from '@/services/identity'
import { usePolicies } from '@/stores/usePolicies'

const route = useRoute()
const { l, tx, date } = useLocalized()
const { to } = useDoor()
const explain = useServiceError()
const { session } = useIdentity()
const { byNo, policies } = usePolicies()
const number = computed(() => String(route.params.no).trim().toUpperCase())
const verification = computed(() => route.name === 'cci-verify')
const owned = computed(() => {
  const policy = byNo(number.value)
  return session.value && policy && accountPhone(policy.holder.phone) === session.value.phone ? policy : null
})
const title = computed(() => verification.value
  ? { ar: 'التحقق من اشتراك CCI', en: 'Verify CCI cover' }
  : { ar: 'بطاقة تأمين CCI', en: 'CCI cover card' })
useTitle(() => tx(title.value))

const record = ref<Awaited<ReturnType<typeof erp.getPolicyStatus>>>(null)
const loading = ref(false)
const error = ref('')
watch([number, verification, owned, policies], async ([no, publicView, policy], previous, onCleanup) => {
  if (no !== previous?.[0] || publicView !== previous?.[1] || (!publicView && !policy)) record.value = null
  error.value = ''
  loading.value = publicView || !!policy
  if (!loading.value) return
  let cancelled = false
  onCleanup(() => { cancelled = true })
  try {
    const status = await erp.getPolicyStatus(no)
    if (!cancelled) record.value = status
  } catch (e) {
    if (!cancelled) error.value = explain(e)
  } finally {
    if (!cancelled) loading.value = false
  }
}, { immediate: true })

const verifyPath = computed(() => to(`cci/verify/${encodeURIComponent(number.value)}`))
const verifyUrl = computed(() => `${location.origin}${location.pathname}#${verifyPath.value}`)
const statuses = computed(() => ({
  active: l('اشتراك نشط', 'Active cover'),
  pending: l('بانتظار تأكيد الدفع', 'Awaiting payment confirmation'),
  expired: l('اشتراك منتهي', 'Expired cover'),
}))
</script>

<template>
  <PageHero :title="title" />
  <section class="container-page policy-area" aria-live="polite">
    <div v-if="!verification && !session" class="stone card">
      <p>{{ l('سجّل الدخول بالهاتف المسجّل على الاشتراك لعرض بطاقتك.', 'Sign in with the registered phone to view your card.') }}</p>
      <RouterLink :to="to('account')" class="btn btn-ink mt-4">{{ l('اذهب إلى حسابي', 'Go to my account') }}</RouterLink>
    </div>
    <p v-else-if="error" role="alert" class="stone card text-err-700">{{ error }}</p>
    <p v-else-if="loading && !record" role="status" class="stone card">{{ l('جارٍ التحقق من الاشتراك…', 'Checking cover…') }}</p>
    <div v-else-if="!record" class="stone card">
      <p>{{ l('تعذّر العثور على الاشتراك بهذا الرقم.', 'No policy matched this number.') }}</p>
      <RouterLink v-if="!verification" :to="to('account')" class="btn btn-line mt-4">{{ l('العودة إلى حسابي', 'Back to my account') }}</RouterLink>
    </div>
    <article v-else class="stone card" aria-labelledby="cci-card-number">
      <div class="card-header">
        <div>
          <p class="text-sm text-ink-700">{{ l('رقم الاشتراك', 'Policy number') }}</p>
          <h2 id="cci-card-number" class="font-bold text-2xl"><bdi>{{ record.policyNo }}</bdi></h2>
        </div>
        <p class="font-semibold text-brand-800">{{ statuses[record.status] }}</p>
      </div>
      <dl class="facts">
        <div v-if="!verification && owned">
          <dt>{{ l('المشترك', 'Policyholder') }}</dt><dd>{{ owned.holder.name }}</dd>
        </div>
        <div v-if="record.start">
          <dt>{{ l('بداية التغطية', 'Cover starts') }}</dt><dd>{{ date(record.start, { dateStyle: 'medium' }) }}</dd>
        </div>
        <div v-if="record.end">
          <dt>{{ l('نهاية التغطية', 'Cover ends') }}</dt><dd>{{ date(record.end, { dateStyle: 'medium' }) }}</dd>
        </div>
      </dl>
      <div v-if="!verification && record.status === 'active'" class="verify">
        <QrCode class="verify-code" :value="verifyUrl" :label="l('رمز التحقق من الاشتراك', 'Policy verification QR code')" />
        <div>
          <RouterLink :to="verifyPath" class="link inline-flex min-h-11 items-center">{{ l('تحقّق من الاشتراك', 'Verify cover') }}</RouterLink>
          <p class="text-sm text-ink-700">{{ l('التحقق في الديمو متاح في المتصفح اللي حُفظ فيه الاشتراك.', 'Demo verification is available in the browser that saved the policy.') }}</p>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
.policy-area {
  margin-top: clamp(28px, 4vw, 48px);
}
.card {
  max-width: 42rem;
  padding: clamp(22px, 3vw, 34px);
}
.card-header,
.facts {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
}
.facts,
.verify {
  border-top: 1px solid var(--color-stone-400);
  margin-top: 16px;
  padding-top: 16px;
}
.facts dt {
  font-size: 13px;
  color: var(--color-ink-700);
}
.facts dd {
  font-weight: 600;
}
.verify {
  display: flex;
  align-items: center;
  gap: 16px;
}
.verify-code {
  width: 7rem;
  flex: none;
  padding: 10px;
  background: white;
}
</style>
