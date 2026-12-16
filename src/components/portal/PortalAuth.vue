<script setup lang="ts">
import { computed } from 'vue'
import { patientSession } from '@/services/patientSession'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, ShieldCheck } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { auth, isPortalView, portalPath } from '@/data/khPortal'
import logo from '@/assets/brand/khcf-khcc-logo.png'
import building from '@/assets/portal/khcc-building.jpg'
import phone from '@/assets/portal/verify-phone.jpg'
import doctor from '@/assets/pages/main/patient-portal.jpg'
import '@/styles/kh-portal.css'

/** Figma 91 · تسجيل الدخول, 69 · إنشاء حساب, 70 · التحقّق من الحساب: the card beside a photograph. */
const props = defineProps<{ mode: 'sign-in' | 'register' | 'verify' }>()
const router = useRouter()
const route = useRoute()
const authLink = (view: 'sign-in' | 'register' | 'verify') => ({ path: to(portalPath(view)), query: route.query })
const { to } = useDoor()
const { tx, l } = useLocalized()
const copy = computed(() => (props.mode === 'sign-in' ? auth.signIn : props.mode === 'register' ? auth.register : auth.verify))
const photo = computed(() => ({ 'sign-in': building, register: doctor, verify: phone })[props.mode])
useTitle(() => tx(copy.value.title))

function submit() {
  if (props.mode !== 'verify') {
    patientSession.begin()
    return router.push(authLink('verify'))
  }
  if (!patientSession.pending) return router.replace(authLink('sign-in'))
  patientSession.complete()
  const next = route.query.next
  return router.replace(to(portalPath(typeof next === 'string' && isPortalView(next) ? next : '')))
}
</script>

<template>
  <div class="kh pt-shell pt-auth">
    <header class="auth-top">
      <RouterLink :to="to('')" class="auth-logo"><img :src="logo" :alt="l('مؤسسة ومركز الحسين للسرطان', 'King Hussein Cancer Foundation and Center')" width="376" height="72" /></RouterLink>
      <RouterLink :to="to('')" class="pt-link auth-back">{{ tx(auth.back) }} <ArrowLeft class="kh-flip" :size="16" aria-hidden="true" /></RouterLink>
    </header>

    <div class="auth-body" :class="mode">
      <section class="pt-card auth-card" :aria-labelledby="`auth-${mode}`">
        <h1 :id="`auth-${mode}`" class="auth-title">{{ tx(copy.title) }}</h1>
        <p class="auth-lede">{{ tx(copy.lede) }}</p>

        <form v-if="mode === 'sign-in'" class="auth-form" @submit.prevent="submit">
          <label class="pt-field"><span>{{ tx(auth.signIn.phone) }}</span>
            <input class="pt-input" type="tel" dir="ltr" :value="auth.signIn.phoneValue" autocomplete="off" />
          </label>
          <label class="pt-field"><span>{{ tx(auth.signIn.password) }}</span>
            <input class="pt-input" type="password" value="demo-pass1" autocomplete="off" />
          </label>
          <p class="pt-note"><ShieldCheck :size="16" aria-hidden="true" />{{ tx(auth.signIn.note) }}</p>
          <button type="submit" class="pt-btn pt-btn--primary pt-btn--block auth-submit">{{ tx(auth.signIn.submit) }}</button>
          <p class="auth-switch">{{ tx(auth.signIn.noAccount) }} <RouterLink :to="authLink('register')">{{ tx(auth.signIn.create) }}</RouterLink></p>
        </form>

        <form v-else-if="mode === 'register'" class="auth-form" @submit.prevent="submit">
          <div class="auth-grid">
            <label v-for="field in auth.register.fields" :key="field.key" class="pt-field"><span>{{ tx(field.label) }}</span>
              <input class="pt-input" :type="field.type" :placeholder="tx(field.placeholder)" :autocomplete="field.auto" :dir="['email', 'tel'].includes(field.type) ? 'ltr' : undefined" />
            </label>
          </div>
          <p class="pt-note"><ShieldCheck :size="16" aria-hidden="true" />{{ tx(auth.register.note) }}</p>
          <button type="submit" class="pt-btn pt-btn--primary pt-btn--block auth-submit">{{ tx(auth.register.submit) }}</button>
          <p class="auth-switch">{{ tx(auth.register.haveAccount) }} <RouterLink :to="authLink('sign-in')">{{ tx(auth.register.signIn) }}</RouterLink></p>
        </form>

        <form v-else class="auth-form" @submit.prevent="submit">
          <p class="auth-phone" dir="ltr">{{ auth.verify.phone }}</p>
          <div class="auth-code">
            <input
              v-for="(digit, i) in auth.verify.code"
              :key="i"
              class="pt-input auth-digit"
              :value="digit"
              inputmode="numeric"
              maxlength="1"
              autocomplete="one-time-code"
              :aria-label="`${tx(auth.verify.digit)} ${i + 1}`"
            />
          </div>
          <p class="pt-note"><ShieldCheck :size="16" aria-hidden="true" />{{ tx(auth.verify.note) }}</p>
          <button type="submit" class="pt-btn pt-btn--primary pt-btn--block auth-submit">{{ tx(auth.verify.submit) }}</button>
          <p class="auth-switch"><RouterLink :to="authLink('sign-in')">{{ tx(auth.verify.change) }}</RouterLink></p>
        </form>
      </section>
      <img class="pt-photo auth-photo" :src="photo" alt="" width="610" height="678" />
    </div>
  </div>
</template>

<style scoped>
.auth-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
  padding: 12px 16px;
  background: #fff;
}
.auth-logo img {
  width: auto;
  height: 32px;
}
.auth-back {
  font-size: 0.9375rem;
}
.auth-body {
  display: grid;
  gap: 20px;
  max-width: 1300px;
  margin-inline: auto;
  padding: 24px 16px 40px;
}
.auth-photo {
  display: none;
}
.auth-title {
  color: var(--color-kh-ink);
  font-size: 1.75rem;
  line-height: 2.5rem;
  font-weight: 700;
}
.auth-lede {
  margin-block-start: 6px;
  color: var(--color-kh-body);
  font-size: 0.9375rem;
  font-weight: 500;
}
.auth-form {
  display: grid;
  gap: 18px;
  margin-block-start: 24px;
}
.auth-grid {
  display: grid;
  gap: 16px;
}
.auth-submit {
  min-height: 48px;
  border-radius: 99px;
  margin-block-start: 6px;
}
.auth-switch {
  color: var(--color-kh-body);
  font-size: 0.875rem;
  font-weight: 500;
  text-align: center;
}
.auth-switch a {
  margin-inline-start: 6px;
  color: var(--color-kh-primary);
  font-size: 1rem;
  font-weight: 700;
}
.auth-switch a:hover {
  text-decoration: underline;
}
.auth-phone {
  color: var(--color-kh-ink);
  font-weight: 700;
  text-align: end;
}
.auth-code {
  display: flex;
  justify-content: center;
  gap: 16px;
}
.auth-digit {
  width: 62px;
  min-height: 56px;
  padding: 0;
  font-size: 1.25rem;
  font-weight: 700;
  text-align: center;
}

@media (width >= 48rem) {
  .auth-top {
    padding-inline: 32px;
  }
  .auth-body {
    padding: 40px 32px 56px;
  }
  .auth-card {
    width: min(100%, 610px);
    margin-inline: auto;
  }
  .auth-grid {
    grid-template-columns: 1fr 1fr;
  }
  .auth-title {
    font-size: 2.25rem;
    line-height: 3.25rem;
  }
  .auth-lede {
    font-size: 1rem;
  }
}

@media (width >= 64rem) {
  .auth-top {
    padding-inline: 40px;
  }
  .auth-body {
    grid-template-columns: minmax(0, 610px) minmax(0, 610px);
    justify-content: center;
    align-items: stretch;
    gap: 20px;
    padding-block: 44px 60px;
  }
  .auth-card {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    min-height: 678px;
    padding: 40px 44px;
  }
  .auth-photo {
    display: block;
    height: 100%;
    min-height: 678px;
  }
  .register .auth-card {
    min-height: 0;
  }
  .register .auth-photo {
    min-height: 0;
  }
}
</style>
