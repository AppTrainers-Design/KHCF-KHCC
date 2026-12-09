<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import type { L10n } from '@/composables/useLocalized'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { DEMO_OTP } from '@/services/identity'
import { useWorkspaceIdentity, workspaceAccount, WORKSPACE_PASSWORD, type Workspace } from '@/services/workspaceIdentity'
import PageHero from '@/components/page/PageHero.vue'

const props = defineProps<{ role: Workspace; title: L10n; lede?: L10n; standalone?: boolean }>()
const { l, tx, locale } = useLocalized()
const explain = useServiceError()
const { accounts, begin, verify, signOut } = useWorkspaceIdentity(props.role)
const username = ref(accounts[0].id)
const password = ref('')
const otp = ref('')
const verifyStep = ref(false)
const error = ref('')
const busy = ref(false)
const codeField = ref<HTMLInputElement | null>(null)
const heading = ref<HTMLElement | null>(null)
const workspace = ref<HTMLElement | null>(null)
const now = ref(Date.now())
const actor = computed(() => workspaceAccount(props.role, now.value))
let timer: number | undefined
onMounted(() => { timer = window.setInterval(() => { now.value = Date.now() }, 1000) })
onUnmounted(() => window.clearInterval(timer))

function reset() {
  verifyStep.value = false
  password.value = ''
  otp.value = ''
  error.value = ''
}

async function leave() {
  signOut()
  reset()
  if (props.standalone) {
    await nextTick()
    workspace.value?.querySelector<HTMLElement>('h1')?.focus()
  }
}

async function submit() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try {
    if (verifyStep.value) {
      await verify(username.value, otp.value)
      reset()
      await nextTick()
      const signedInHeading = props.standalone ? workspace.value?.querySelector('h1') : heading.value
      signedInHeading?.focus()
    } else {
      await begin(username.value, password.value)
      password.value = ''
      verifyStep.value = true
      await nextTick()
      codeField.value?.focus()
    }
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}

function expiry(value: string) {
  return new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-JO-u-nu-latn' : 'en-JO', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Amman',
  }).format(new Date(value))
}
</script>

<template>
  <PageHero v-if="!standalone" :title="title" :lede="lede" compact />
  <section ref="workspace" :class="standalone ? 'workplace--standalone' : 'container-page workplace'">
    <form v-if="!actor" class="stone entry" @submit.prevent="submit">
      <slot v-if="standalone" name="sign-in-heading" />
      <h2 class="mb-4 text-[1.35rem] font-bold">{{ l('الدخول بتحقّق ثنائي', 'Two-step sign-in') }}</h2>
      <template v-if="!verifyStep">
        <label for="workspace-user">{{ l('الحساب التجريبي', 'Demo account') }}</label>
        <select id="workspace-user" v-model="username" class="field" :disabled="busy">
          <option v-for="item in accounts" :key="item.id" :value="item.id">{{ tx(item) }}</option>
        </select>
        <label for="workspace-password" class="mt-3">{{ l('كلمة المرور', 'Password') }}</label>
        <input id="workspace-password" v-model="password" class="field" type="password" dir="ltr" autocomplete="current-password" required />
        <p class="mt-2 text-sm text-ink-700">{{ l('كلمة المرور التجريبية', 'Demo password') }} · <bdi>{{ WORKSPACE_PASSWORD }}</bdi></p>
      </template>
      <template v-else>
        <label for="workspace-code">{{ l('رمز التحقق', 'Verification code') }}</label>
        <input id="workspace-code" ref="codeField" v-model="otp" class="field" inputmode="numeric" maxlength="6" dir="ltr" autocomplete="one-time-code" required />
        <p class="mt-2 text-sm text-ink-700">{{ l('رمز التحقق التجريبي', 'Demo verification code') }} · <bdi>{{ DEMO_OTP }}</bdi></p>
      </template>
      <p v-if="error" class="mt-3 font-semibold text-err-700" role="alert">{{ error }}</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <button type="submit" class="btn btn-ink" :disabled="busy">{{ verifyStep ? l('ادخل', 'Sign in') : l('تابع للتحقق', 'Continue to verification') }}</button>
        <button v-if="verifyStep" type="button" class="btn btn-line" :disabled="busy" @click="reset">{{ l('ارجع للحسابات', 'Back to accounts') }}</button>
      </div>
      <slot v-if="standalone" name="sign-in-actions" />
    </form>
    <template v-else>
      <div v-if="!standalone" class="workplace-head">
        <div>
          <h2 ref="heading" tabindex="-1" class="text-[1.35rem] font-bold">{{ tx(actor) }}</h2>
          <p v-if="actor.expires" class="mt-1 text-sm text-ink-700">{{ l('ينتهي الحساب في', 'Account expires') }} · {{ expiry(actor.expires) }}</p>
        </div>
        <button type="button" class="btn btn-line" @click="leave">{{ l('سجّل الخروج', 'Sign out') }}</button>
      </div>
      <slot :operator="actor.id" :actor="actor" :leave="leave" :key="actor.id" />
    </template>
  </section>
</template>

<style scoped>
.workplace { margin-top: clamp(24px, 4vw, 44px); }
.entry { max-width: 36rem; padding: clamp(20px, 3vw, 30px); }
.entry label { display: block; margin-bottom: 6px; font-weight: 600; }
.workplace-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }
</style>
