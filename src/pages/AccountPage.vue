<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import PageHero from '@/components/page/PageHero.vue'
import StatusChip from '@/components/flow/StatusChip.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { useTitle } from '@/composables/useTitle'
import { useFlows } from '@/services/flows'
import { accountPhone, DEMO_OTP, useIdentity } from '@/services/identity'
import { usePolicies } from '@/stores/usePolicies'
import { useTransactions } from '@/stores/useTransactions'
import { useToast } from '@/stores/useToast'

const { l, t, tx, date, price } = useLocalized()
const { to } = useDoor()
const explain = useServiceError()
const { session, sendOtp, verifyOtp, signOut } = useIdentity()
const { transactions } = useTransactions()
const { policies } = usePolicies()
const { stopRecurring } = useFlows()
const { show } = useToast()
const title = { ar: 'حسابي', en: 'My account' }
useTitle(() => tx(title))

const phone = ref('')
const code = ref('')
const codeSent = ref(false)
const busy = ref(false)
const stopping = ref('')
const error = ref('')
const primaryInput = ref<HTMLInputElement | null>(null)
const accountHeading = ref<HTMLElement | null>(null)
const owns = (number: string) => !!session.value && accountPhone(number) === session.value.phone
const activity = computed(() => transactions.value.filter((entry) => owns(entry.payer.phone)))
const cover = computed(() => policies.value.filter((policy) => owns(policy.holder.phone)))

async function resetForm() {
  codeSent.value = false
  code.value = ''
  error.value = ''
  await nextTick()
  primaryInput.value?.focus()
}

function leave() {
  signOut()
  phone.value = ''
  void resetForm()
}

async function submit() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try {
    if (codeSent.value) {
      await verifyOtp(phone.value, code.value)
      await nextTick()
      accountHeading.value?.focus()
    } else {
      await sendOtp(phone.value)
      codeSent.value = true
      await nextTick()
      primaryInput.value?.focus()
    }
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}

async function stop(ref: string) {
  if (!session.value || stopping.value) return
  stopping.value = ref
  error.value = ''
  try {
    await stopRecurring(ref, session.value.phone)
    show(l('أُوقف التبرع الشهري. يبقى إيصال الدفعة السابقة في حسابك.', 'Monthly giving stopped. Your existing receipt stays in your account.'))
  } catch (e) {
    error.value = explain(e)
  } finally {
    stopping.value = ''
  }
}
</script>

<template>
  <PageHero :title="title" :lede="{ ar: 'تابع تبرعاتك وإيصالاتك واشتراكات تأمين CCI.', en: 'View your donations, receipts and CCI cover.' }" />

  <div class="container-page account">
    <section v-if="!session" class="stone sign-in" aria-labelledby="account-signin">
      <h2 id="account-signin" class="text-xl font-bold">{{ l('الدخول برمز لمرة واحدة', 'Sign in with a one-time code') }}</h2>
      <form class="mt-4" @submit.prevent="submit">
        <template v-if="!codeSent">
          <label for="account-phone">{{ t('form.phone') }}</label>
          <input id="account-phone" ref="primaryInput" v-model="phone" class="field" type="tel" dir="ltr" placeholder="0790000001" required :readonly="busy" />
          <p class="mt-2 text-sm text-ink-700">{{ l('رقم تجريبي فيه تبرعات وتأمين', 'Sample account with donations and cover') }} <bdi>0790000001</bdi></p>
        </template>
        <template v-else>
          <label for="account-code">{{ l('رمز الدخول', 'Sign-in code') }}</label>
          <input id="account-code" ref="primaryInput" v-model="code" class="field" inputmode="numeric" autocomplete="one-time-code" dir="ltr" maxlength="6" required :readonly="busy" />
          <p class="mt-2 text-sm text-ink-700">{{ l('استخدم رمز المحاكاة', 'Use the demo code') }} <bdi class="font-bold">{{ DEMO_OTP }}</bdi></p>
        </template>
        <p v-if="error" role="alert" class="mt-3 font-semibold text-err-700">{{ error }}</p>
        <div class="mt-4 flex flex-wrap gap-2">
          <button type="submit" class="btn btn-ink" :disabled="busy">{{ codeSent ? l('ادخل إلى حسابي', 'Sign in') : l('اطلب رمز الدخول', 'Request code') }}</button>
          <button v-if="codeSent" type="button" class="btn btn-line" :disabled="busy" @click="resetForm">{{ l('غيّر الرقم أو اطلب رمزاً جديداً', 'Change number or request a new code') }}</button>
        </div>
      </form>
    </section>

    <template v-else>
      <div class="account-head">
        <h2 ref="accountHeading" tabindex="-1" class="text-lg font-bold">{{ l('مسجّل الدخول بالرقم', 'Signed in as') }} <bdi>{{ session.phone }}</bdi></h2>
        <button type="button" class="btn btn-line" @click="leave">{{ l('سجّل الخروج', 'Sign out') }}</button>
      </div>
      <p v-if="error" role="alert" class="mt-3 font-semibold text-err-700">{{ error }}</p>
      <div class="ledger">
        <section class="stone part" aria-labelledby="account-activity">
          <h2 id="account-activity" class="text-xl font-bold">{{ l('المعاملات والإيصالات', 'Transactions and receipts') }}</h2>
          <p v-if="!activity.length" class="mt-3 text-ink-700">{{ l('لا توجد معاملات مرتبطة بهذا الرقم.', 'There are no transactions linked to this number.') }}</p>
          <ul v-else class="records">
            <li v-for="entry in activity" :key="entry.ref">
              <div class="record-head">
                <h3 class="font-bold">{{ t(`tx.type.${entry.type}`) }} <span dir="ltr" class="inline-block">{{ price(entry.amount) }} JOD</span></h3>
                <StatusChip :status="entry.status" />
              </div>
              <p class="mt-1 text-sm text-ink-700"><bdi>{{ entry.ref }}</bdi> · {{ date(entry.createdAt.slice(0, 10), { dateStyle: 'medium' }) }}</p>
              <p v-if="entry.frequency === 'monthly' && entry.status === 'confirmed'" class="mt-1 text-sm">
                {{ entry.recurringStoppedAt ? l('التبرع الشهري متوقف', 'Monthly giving stopped') : l('تبرع شهري نشط في المحاكاة', 'Monthly giving active in the demo') }}
              </p>
              <div class="mt-2 flex flex-wrap gap-2">
                <RouterLink
                  class="btn btn-line"
                  :to="entry.receiptNo && entry.status === 'confirmed' ? to(`receipt/${entry.receiptNo}`) : to(`track?ref=${entry.ref}`)"
                >{{ entry.receiptNo && entry.status === 'confirmed' ? l('اعرض الإيصال', 'View receipt') : l('تتبّع المعاملة', 'Track transaction') }}</RouterLink>
                <button v-if="entry.frequency === 'monthly' && entry.status === 'confirmed' && !entry.recurringStoppedAt" type="button" class="btn btn-line" :disabled="!!stopping" @click="stop(entry.ref)">
                  {{ l('أوقف التبرع الشهري', 'Stop monthly giving') }}
                </button>
              </div>
            </li>
          </ul>
        </section>
        <section class="stone stone--pale part" aria-labelledby="account-cover">
          <h2 id="account-cover" class="text-xl font-bold">{{ l('اشتراكات تأمين CCI', 'CCI cover') }}</h2>
          <p v-if="!cover.length" class="mt-3 text-ink-700">{{ l('لا توجد اشتراكات مرتبطة بهذا الرقم.', 'There are no policies linked to this number.') }}</p>
          <ul v-else class="records">
            <li v-for="policy in cover" :key="policy.policyNo">
              <h3 class="font-bold"><bdi>{{ policy.policyNo }}</bdi></h3>
              <p v-if="policy.status === 'pending'" class="mt-1 text-ink-700">{{ l('بانتظار تأكيد الدفع', 'Awaiting payment confirmation') }}</p>
              <template v-else>
                <p v-if="policy.end" class="mt-1 text-ink-700">{{ l('نهاية التغطية', 'Coverage end date') }} · {{ date(policy.end, { dateStyle: 'medium' }) }}</p>
                <div class="mt-3 flex flex-wrap gap-2">
                  <RouterLink :to="to(`account/cci/${policy.policyNo}`)" class="btn btn-ink">{{ l('اعرض بطاقة CCI', 'View CCI card') }}</RouterLink>
                  <RouterLink :to="to(`cci/renew?policy=${policy.policyNo}`)" class="btn btn-line">{{ l('جدّد الاشتراك', 'Renew cover') }}</RouterLink>
                </div>
              </template>
            </li>
          </ul>
        </section>
      </div>
    </template>
  </div>
</template>

<style scoped>
.account {
  margin-top: clamp(28px, 4vw, 48px);
}
.sign-in {
  max-width: 38rem;
}
.sign-in,
.part {
  min-width: 0;
  padding: clamp(22px, 3vw, 34px);
}
label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
}
.account-head,
.record-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
}
.ledger {
  display: grid;
  align-items: start;
  gap: 10px;
  margin-top: 16px;
}
.records {
  margin-top: 10px;
}
.records li {
  border-top: 1px solid var(--color-stone-400);
  padding-block: 14px;
}
.records li:last-child {
  padding-bottom: 0;
}
@container flow (width >= 64rem) {
  .ledger { grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); }
}
</style>
