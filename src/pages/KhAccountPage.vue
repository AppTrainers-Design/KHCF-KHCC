<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { useTitle } from '@/composables/useTitle'
import { useFlows } from '@/services/flows'
import { accountPhone, DEMO_OTP, useIdentity } from '@/services/identity'
import { usePolicies } from '@/stores/usePolicies'
import { useTransactions, type Transaction } from '@/stores/useTransactions'
import { useToast } from '@/stores/useToast'
import { campaignBySlug } from '@/data/campaigns'
import { khTarget } from '@/data/khPages'
import { ACCOUNT_TABS, account as a, type AccountTab } from '@/data/khAccount'
import schoolPhoto from '@/assets/home/campaign-school.png'

/**
 * Figma 112–117 · حسابي (197:10157–10162): signed out, the welcome card with the
 * one-time-code sign-in; signed in, five tabs over the demo records of that number.
 */
const route = useRoute()
const { to } = useDoor()
const { tx, t, l, price, date } = useLocalized()
const explain = useServiceError()
const toast = useToast()
const { session, sendOtp, verifyOtp, signOut } = useIdentity()
const { transactions } = useTransactions()
const { policies } = usePolicies()
const { stopRecurring } = useFlows()

const tab = computed<AccountTab>(() => {
  const raw = String(route.params.tab ?? '')
  return (ACCOUNT_TABS as readonly string[]).includes(raw) ? (raw as AccountTab) : 'info'
})
useTitle(() => tx(session.value ? a.tabs[tab.value] : a.signIn.title))

const site = (frame: string) => to(khTarget(frame) ?? '')
const owns = (phone: string) => !!session.value && accountPhone(phone) === session.value.phone
const activity = computed(() => transactions.value.filter((entry) => owns(entry.payer.phone)))
const gifts = computed(() => activity.value.filter((entry) => entry.type === 'donation'))
const cover = computed(() => policies.value.filter((policy) => owns(policy.holder.phone)))
const person = computed(() => {
  const payer = activity.value[0]?.payer
  const holder = cover.value[0]?.holder
  return {
    name: payer?.name || holder?.name || tx(a.info.sampleName),
    email: payer?.email || holder?.email || a.info.sampleEmail,
  }
})

/* sign-in */
const opened = ref(false)
const phone = ref('0790000001')
const code = ref('')
const codeSent = ref(false)
const busy = ref(false)
const error = ref('')
const field = ref<HTMLInputElement | null>(null)
const heading = ref<HTMLElement | null>(null)

async function open() {
  opened.value = true
  await nextTick()
  field.value?.focus()
}
async function submit() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try {
    if (codeSent.value) {
      await verifyOtp(phone.value, code.value)
      await nextTick()
      heading.value?.focus()
    } else {
      await sendOtp(phone.value)
      codeSent.value = true
      code.value = ''
      await nextTick()
      field.value?.focus()
    }
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
async function restart() {
  codeSent.value = false
  error.value = ''
  await nextTick()
  field.value?.focus()
}
function leave() {
  signOut()
  opened.value = false
  codeSent.value = false
}

/* donations */
const stopping = ref('')
const giftTitle = (entry: Transaction) =>
  (entry.campaign && campaignBySlug(entry.campaign)?.title) || a.donations.general
const hasReceipt = (entry: Transaction) => !!entry.receiptNo && entry.status === 'confirmed'
async function stop(ref: string) {
  if (!session.value || stopping.value) return
  stopping.value = ref
  error.value = ''
  try {
    await stopRecurring(ref, session.value.phone)
    toast.show(tx(a.donations.stoppedToast))
  } catch (e) {
    error.value = explain(e)
  } finally {
    stopping.value = ''
  }
}

/* settings */
const messages = ref(false)
function toggleMessages() {
  messages.value = !messages.value
  toast.show(tx(messages.value ? a.settings.onToast : a.settings.offToast))
}
</script>

<template>
  <div class="kh kh-main-page acct-page">
    <div class="acct-wrap">
      <!-- 112 · الدخول إلى حسابي -->
      <template v-if="!session">
        <div class="acct-head">
          <h1 class="acct-title">{{ tx(a.signIn.title) }}</h1>
          <RouterLink :to="to('')" class="acct-pill">{{ tx(a.signIn.back) }}</RouterLink>
        </div>
        <section class="acct-card welcome" aria-labelledby="acct-hello">
          <div class="welcome-copy">
            <h2 id="acct-hello" class="welcome-title">{{ tx(a.signIn.hello) }}</h2>
            <p class="welcome-lede">{{ tx(a.signIn.lede) }}</p>

            <form v-if="opened" class="otp" @submit.prevent="submit">
              <template v-if="!codeSent">
                <label for="acct-phone">{{ tx(a.signIn.phone) }}</label>
                <input id="acct-phone" ref="field" v-model="phone" class="acct-input" type="tel" dir="ltr" autocomplete="tel" required :readonly="busy" />
                <p class="otp-hint">{{ tx(a.signIn.sample) }} <bdi>0790000001</bdi></p>
              </template>
              <template v-else>
                <label for="acct-code">{{ tx(a.signIn.code) }}</label>
                <input id="acct-code" ref="field" v-model="code" class="acct-input" inputmode="numeric" autocomplete="one-time-code" dir="ltr" maxlength="6" required :readonly="busy" />
                <p class="otp-hint">{{ tx(a.signIn.useCode) }} <bdi class="otp-code">{{ DEMO_OTP }}</bdi></p>
              </template>
              <p v-if="error" role="alert" class="acct-error">{{ error }}</p>
              <button type="submit" class="acct-btn acct-btn--solid acct-btn--block" :disabled="busy">{{ tx(codeSent ? a.signIn.enter : a.signIn.request) }}</button>
              <button v-if="codeSent" type="button" class="acct-btn acct-btn--soft acct-btn--block" :disabled="busy" @click="restart">{{ tx(a.signIn.change) }}</button>
            </form>
            <template v-else>
              <button type="button" class="acct-btn acct-btn--solid acct-btn--block" @click="open">{{ tx(a.signIn.open) }}</button>
              <RouterLink :to="to('donate')" class="acct-btn acct-btn--soft acct-btn--block">{{ tx(a.signIn.guest) }}</RouterLink>
            </template>
            <p class="welcome-note">{{ tx(a.signIn.note) }}</p>
          </div>
          <img class="welcome-photo" :src="schoolPhoto" alt="" width="420" height="302" />
        </section>
      </template>

      <!-- 113–117 · حسابي -->
      <template v-else>
        <div class="acct-head">
          <h1 ref="heading" class="acct-title" tabindex="-1">{{ tx(a.title) }}</h1>
          <button type="button" class="acct-pill" @click="leave">{{ tx(a.signOut) }}</button>
        </div>

        <nav class="acct-tabs" :aria-label="tx(a.title)">
          <RouterLink v-for="key in ACCOUNT_TABS" :key="key" :to="to(`account/${key}`)" class="acct-tab" :aria-current="tab === key ? 'page' : undefined">{{ tx(a.tabs[key]) }}</RouterLink>
        </nav>

        <p v-if="error" role="alert" class="acct-error">{{ error }}</p>

        <section v-if="tab === 'info'" class="acct-card" aria-labelledby="acct-sec">
          <h2 id="acct-sec" class="acct-sec">{{ tx(a.info.title) }}</h2>
          <dl class="acct-rows">
            <div class="acct-row"><dt>{{ tx(a.info.name) }}</dt><dd>{{ person.name }}</dd></div>
            <div class="acct-row"><dt>{{ tx(a.info.email) }}</dt><dd dir="ltr">{{ person.email }}</dd></div>
            <div class="acct-row"><dt>{{ tx(a.info.phone) }}</dt><dd dir="ltr">{{ session.phone }}</dd></div>
          </dl>
          <div class="acct-acts">
            <button type="button" class="acct-btn acct-btn--soft" @click="toast.show(tx(a.info.updated))">{{ tx(a.info.update) }}</button>
            <RouterLink :to="to('account/donations')" class="acct-btn acct-btn--solid">{{ tx(a.info.donations) }}</RouterLink>
          </div>
        </section>

        <section v-else-if="tab === 'donations'" class="acct-card" aria-labelledby="acct-sec">
          <h2 id="acct-sec" class="acct-sec">{{ tx(a.donations.title) }}</h2>
          <p v-if="!gifts.length" class="acct-empty">{{ tx(a.donations.empty) }}</p>
          <ul v-else class="gifts">
            <li v-for="entry in gifts" :key="entry.ref" class="gift">
              <div class="gift-top">
                <div class="gift-copy">
                  <h3 class="gift-title">{{ tx(giftTitle(entry)) }}</h3>
                  <p class="gift-amount" dir="ltr">{{ price(entry.amount) }} {{ l('د.أ', 'JOD') }}</p>
                  <p class="gift-meta">
                    {{ tx(entry.frequency === 'monthly' ? (entry.recurringStoppedAt ? a.donations.stopped : a.donations.monthly) : a.donations.once) }}
                    <span aria-hidden="true">•</span>
                    <span :class="`gift-state gift-state--${entry.status}`">{{ entry.status === 'confirmed' ? l('مكتمل', 'Completed') : t(`tx.status.${entry.status}`) }}</span>
                  </p>
                </div>
                <img class="gift-photo" :src="schoolPhoto" alt="" width="240" height="146" />
              </div>
              <dl class="acct-rows">
                <div class="acct-row"><dt>{{ tx(a.donations.ref) }}</dt><dd><bdi>{{ entry.ref }}</bdi> <span class="gift-date">{{ date(entry.createdAt.slice(0, 10), { dateStyle: 'medium' }) }}</span></dd></div>
              </dl>
              <div class="acct-acts">
                <RouterLink :to="to('donate')" class="acct-btn acct-btn--soft">{{ tx(a.donations.fresh) }}</RouterLink>
                <RouterLink :to="hasReceipt(entry) ? to(`receipt/${entry.receiptNo}`) : to(`track?ref=${entry.ref}`)" class="acct-btn acct-btn--solid">{{ tx(hasReceipt(entry) ? a.donations.receipt : a.donations.track) }}</RouterLink>
                <button v-if="entry.frequency === 'monthly' && entry.status === 'confirmed' && !entry.recurringStoppedAt" type="button" class="acct-btn acct-btn--line" :disabled="!!stopping" @click="stop(entry.ref)">{{ tx(a.donations.stop) }}</button>
              </div>
            </li>
          </ul>
          <div v-if="!gifts.length" class="acct-acts">
            <RouterLink :to="to('donate')" class="acct-btn acct-btn--solid">{{ tx(a.donations.fresh) }}</RouterLink>
          </div>
        </section>

        <section v-else-if="tab === 'care'" class="acct-card" aria-labelledby="acct-sec">
          <h2 id="acct-sec" class="acct-sec">{{ tx(a.care.title) }}</h2>
          <template v-if="cover.length">
            <div v-for="policy in cover" :key="policy.policyNo" class="policy">
              <dl class="acct-rows">
                <div class="acct-row"><dt>{{ tx(a.care.kind) }}</dt><dd>{{ tx(policy.members.length > 1 ? a.care.family : a.care.single) }}</dd></div>
                <div class="acct-row"><dt>{{ tx(a.care.state) }}</dt><dd>{{ tx(a.care.states[policy.status]) }}</dd></div>
                <div class="acct-row"><dt>{{ tx(a.care.number) }}</dt><dd><bdi>{{ policy.policyNo }}</bdi></dd></div>
              </dl>
              <template v-if="policy.status !== 'pending'">
                <p class="acct-note">{{ tx(a.care.note) }}</p>
                <div class="acct-acts">
                  <RouterLink :to="to(`account/cci/${policy.policyNo}`)" class="acct-btn acct-btn--soft">{{ tx(a.care.details) }}</RouterLink>
                  <RouterLink :to="to(`cci/renew?policy=${policy.policyNo}`)" class="acct-btn acct-btn--solid">{{ tx(a.care.renew) }}</RouterLink>
                </div>
              </template>
            </div>
          </template>
          <template v-else>
            <p class="acct-empty">{{ tx(a.care.empty) }}</p>
            <div class="acct-acts"><RouterLink :to="site('51:3295')" class="acct-btn acct-btn--solid">{{ tx(a.care.join) }}</RouterLink></div>
          </template>
        </section>

        <section v-else-if="tab === 'volunteer'" class="acct-card" aria-labelledby="acct-sec">
          <h2 id="acct-sec" class="acct-sec">{{ tx(a.volunteer.title) }}</h2>
          <dl class="acct-rows">
            <div v-for="row in a.volunteer.rows" :key="row.label.ar" class="acct-row"><dt>{{ tx(row.label) }}</dt><dd>{{ tx(row.value) }}</dd></div>
          </dl>
          <div class="acct-acts"><RouterLink :to="site('65:1549')" class="acct-btn acct-btn--solid">{{ tx(a.volunteer.browse) }}</RouterLink></div>
        </section>

        <section v-else class="acct-card" aria-labelledby="acct-sec">
          <h2 id="acct-sec" class="acct-sec">{{ tx(a.settings.title) }}</h2>
          <p class="acct-note">{{ tx(a.settings.lede) }}</p>
          <div class="acct-stack">
            <button type="button" class="acct-btn acct-btn--solid" :aria-pressed="messages" @click="toggleMessages">{{ tx(messages ? a.settings.off : a.settings.on) }}</button>
            <RouterLink :to="site('65:1581')" class="acct-btn acct-btn--soft">{{ tx(a.settings.privacy) }}</RouterLink>
          </div>
        </section>

        <p class="acct-foot">{{ tx(a.footnote) }}</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.acct-page {
  background: #f3f7fc;
  font-family: var(--font-kh, inherit);
}
.acct-wrap {
  width: 100%;
  max-width: calc(1130px + 2 * var(--gutter));
  margin-inline: auto;
  padding: 32px var(--gutter) 64px;
  --gutter: 16px;
}
.acct-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-block-end: 24px;
}
.acct-title {
  color: var(--color-kh-ink);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.3;
}
.acct-title:focus {
  outline: none;
}
.acct-pill {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding-inline: 18px;
  border: 0;
  border-radius: 99px;
  background: #e8f1fd;
  color: var(--color-kh-primary);
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
}
.acct-pill:hover {
  background: #d9e8fb;
}
.acct-card {
  padding: 24px 16px;
  border: 1px solid #e1e9f3;
  border-radius: 24px;
  background: #fff;
}
.acct-sec {
  margin-block-end: 20px;
  color: var(--color-kh-ink);
  font-size: 1.375rem;
  font-weight: 700;
}

/* buttons */
.acct-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding-inline: 28px;
  border: 1px solid transparent;
  border-radius: 99px;
  font-size: 0.9375rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.acct-btn:disabled {
  opacity: 0.6;
  cursor: progress;
}
.acct-btn--solid {
  background: var(--color-kh-primary);
  color: #fff;
}
.acct-btn--solid:hover {
  background: #0450bd;
}
.acct-btn--soft {
  background: #e8f1fd;
  color: var(--color-kh-primary);
}
.acct-btn--soft:hover {
  background: #d9e8fb;
}
.acct-btn--line {
  border-color: #c9d8eb;
  background: #fff;
  color: var(--color-kh-ink);
}
.acct-btn--block {
  width: 100%;
}
.acct-acts {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-block-start: 16px;
}
.acct-acts .acct-btn {
  flex: 1 1 160px;
}
.acct-stack {
  display: grid;
  gap: 14px;
  margin-block-start: 18px;
}

/* welcome */
.welcome {
  display: grid;
  gap: 24px;
}
.welcome-copy {
  display: grid;
  align-content: center;
  gap: 12px;
}
.welcome-title {
  color: var(--color-kh-ink);
  font-size: 1.5rem;
  font-weight: 700;
}
.welcome-lede {
  margin-block-end: 8px;
  color: var(--color-kh-body);
  font-size: 0.9375rem;
}
.welcome-note {
  color: var(--color-kh-body);
  font-size: 0.8125rem;
  font-weight: 700;
}
.welcome-photo {
  order: -1;
  width: 100%;
  height: auto;
  aspect-ratio: 420 / 302;
  border-radius: 12px;
  object-fit: cover;
}
.otp {
  display: grid;
  gap: 10px;
}
.otp label {
  color: var(--color-kh-ink);
  font-weight: 700;
}
.acct-input {
  min-height: 48px;
  padding-inline: 16px;
  border: 1px solid #d5e1ef;
  border-radius: 12px;
  background: #fff;
  font-size: 1rem;
}
.acct-input:focus {
  border-color: var(--color-kh-primary);
  outline: 2px solid rgb(10 102 214 / 0.2);
}
.otp-hint {
  color: var(--color-kh-body);
  font-size: 0.8125rem;
}
.otp-code {
  color: var(--color-kh-ink);
  font-weight: 700;
}
.acct-error {
  margin-block: 8px;
  color: #b42323;
  font-weight: 700;
}

/* tabs */
.acct-tabs {
  display: flex;
  gap: 8px;
  margin-block-end: 24px;
  overflow-x: auto;
  scrollbar-width: none;
}
.acct-tab {
  display: inline-flex;
  flex: 1 0 auto;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding-inline: 18px;
  border-radius: 99px;
  background: #e8f1fd;
  color: var(--color-kh-primary);
  font-size: 0.875rem;
  font-weight: 700;
  white-space: nowrap;
}
.acct-tab:hover {
  background: #d9e8fb;
}
.acct-tab[aria-current='page'] {
  background: var(--color-kh-primary);
  color: #fff;
}

/* rows */
.acct-rows {
  display: grid;
  gap: 16px;
}
.acct-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 16px;
  min-height: 56px;
  padding: 10px 14px;
  border-radius: 14px;
  background: #f3f7fc;
}
.acct-row dt {
  color: var(--color-kh-body);
  font-size: 0.9375rem;
}
.acct-row dd {
  color: var(--color-kh-ink);
  font-size: 1rem;
  font-weight: 700;
}
.acct-note,
.acct-empty {
  margin-block-start: 16px;
  color: var(--color-kh-body);
  font-size: 0.9375rem;
}
.acct-sec + .acct-note {
  margin-block-start: 0;
}
.acct-foot {
  margin-block-start: 24px;
  color: var(--color-kh-body);
  font-size: 0.8125rem;
  font-weight: 700;
}

/* donations */
.gifts {
  display: grid;
  gap: 28px;
}
.gift + .gift {
  padding-block-start: 28px;
  border-block-start: 1px solid #e1e9f3;
}
.gift-top {
  display: grid;
  gap: 16px;
  margin-block-end: 16px;
}
.gift-copy {
  display: grid;
  align-content: center;
  gap: 10px;
}
.gift-title {
  color: var(--color-kh-ink);
  font-size: 1.125rem;
  font-weight: 700;
}
.gift-amount {
  justify-self: start;
  color: var(--color-kh-primary);
  font-size: 1.5rem;
  font-weight: 700;
}
.gift-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  color: #0f7a55;
  font-size: 0.875rem;
  font-weight: 700;
}
.gift-state--pending,
.gift-state--initiated {
  color: #a16207;
}
.gift-state--failed,
.gift-state--reversed {
  color: #b42323;
}
.gift-photo {
  order: -1;
  width: 100%;
  max-width: 240px;
  height: auto;
  aspect-ratio: 240 / 146;
  border-radius: 12px;
  object-fit: cover;
}
.gift-date {
  margin-inline-start: 8px;
  color: var(--color-kh-body);
  font-size: 0.8125rem;
  font-weight: 500;
}
.policy + .policy {
  margin-block-start: 24px;
  padding-block-start: 24px;
  border-block-start: 1px solid #e1e9f3;
}

/* 390 frames: tabs wrap three then two, photos run full width, rows stack and the main action comes first */
@media (width < 48rem) {
  .acct-title {
    font-size: 1.5rem;
  }
  .acct-pill {
    flex: none;
    white-space: nowrap;
  }
  .acct-tabs {
    flex-wrap: wrap;
    overflow: visible;
  }
  .acct-tab {
    flex: 1 1 28%;
  }
  .gift-photo {
    max-width: none;
  }
  .acct-row {
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
  }
  .acct-acts {
    flex-direction: column-reverse;
  }
  .acct-acts .acct-btn {
    flex: none;
    width: 100%;
  }
}
@media (width >= 48rem) {
  .acct-wrap {
    --gutter: 32px;
    padding-block: 40px 72px;
  }
  .acct-title {
    font-size: 2rem;
  }
  .acct-card {
    padding: 28px;
  }
  .acct-tab {
    flex: 1 1 0;
  }
  .acct-acts .acct-btn {
    flex: 0 0 auto;
    min-width: 180px;
  }
  .acct-stack {
    justify-items: start;
  }
  .acct-stack .acct-btn {
    min-width: 192px;
  }
  .gift-top {
    grid-template-columns: minmax(0, 1fr) 240px;
  }
  .gift-photo {
    order: 0;
  }
}
@media (width >= 64rem) {
  .acct-wrap {
    --gutter: 40px;
  }
  .acct-title {
    font-size: 2.25rem;
  }
  .welcome {
    grid-template-columns: minmax(0, 1fr) 420px;
    gap: 32px;
  }
  .welcome-photo {
    order: 0;
  }
  .welcome-copy {
    padding-block: 24px;
  }
  .welcome-title {
    font-size: 1.75rem;
  }
}
</style>
