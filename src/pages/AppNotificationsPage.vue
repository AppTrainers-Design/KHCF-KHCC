<script setup lang="ts">
import { computed, ref } from 'vue'
import PageHero from '@/components/page/PageHero.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { useServiceError } from '@/composables/useServiceError'
import { useIdentity } from '@/services/identity'
import { sendSubscribedPush, setPushSubscription } from '@/services/notify'
import { useNotifications } from '@/stores/useNotifications'
import { useTransactions } from '@/stores/useTransactions'

const { to } = useDoor()
const { l, tx, locale } = useLocalized()
const explain = useServiceError()
const { session } = useIdentity()
const { outbox, pushAccounts, provider } = useNotifications()
const { byRef } = useTransactions()
const title = { ar: 'الإشعارات', en: 'Notifications' }
useTitle(() => tx(title))
const busy = ref(false)
const error = ref('')
const subscribed = computed(() => !!session.value && pushAccounts.value.includes(session.value.phone))
const messages = computed(() => outbox.value.filter((item) => item.channel === 'push' && item.to === session.value?.phone))

async function update(action: 'toggle' | 'sample') {
  if (!session.value || busy.value) return
  const { phone } = session.value
  busy.value = true
  error.value = ''
  try {
    if (action === 'toggle') await setPushSubscription(phone, !subscribed.value)
    else await sendSubscribedPush(phone, 'demo-push', 'KHCF demo push delivery', undefined, { channel: 'app' })
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}

function time(iso: string) {
  return new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-JO-u-nu-latn' : 'en-JO', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Amman',
  }).format(new Date(iso))
}
</script>

<template>
  <PageHero :title="title" />
  <section class="container-page inbox">
    <div class="stone panel">
      <p class="text-ink-700">{{ l('إشعارات محاكاة داخل التطبيق.', 'Simulated notifications inside the app.') }}</p>
      <RouterLink v-if="!session" :to="to('account')" class="btn btn-ink mt-4">{{ l('سجّل الدخول إلى حسابك', 'Sign in to your account') }}</RouterLink>
      <template v-else>
        <p class="mt-2 text-sm">{{ l('المزوّد', 'Provider') }} · <bdi>{{ provider === 'infobip' ? 'Infobip' : l('المزوّد المحلي', 'Local gateway') }}</bdi></p>
        <div class="mt-4 flex flex-wrap gap-2">
          <button type="button" class="btn btn-ink" :disabled="busy" @click="update('toggle')">{{ subscribed ? l('أوقف الإشعارات', 'Turn off notifications') : l('فعّل الإشعارات', 'Enable notifications') }}</button>
          <button v-if="subscribed" type="button" class="btn btn-line" :disabled="busy" @click="update('sample')">{{ l('أرسل إشعاراً تجريبياً', 'Send a sample alert') }}</button>
        </div>
        <p v-if="error" class="mt-3 text-err-700" role="alert">{{ error }}</p>
        <p v-if="!messages.length" class="mt-4 text-sm text-ink-700">{{ l('ما وصلك أي إشعار بعد.', 'There are no notifications yet.') }}</p>
        <ul v-else class="messages" aria-live="polite">
          <li v-for="message in messages" :key="message.id">
            <p class="font-semibold">{{ message.template === 'receipt' ? l('صدر إيصال المعاملة', 'Your receipt is ready') : l('وصل إشعار تجريبي', 'Sample alert delivered') }}</p>
            <p class="text-sm text-ink-700">{{ time(message.at) }} · <bdi>{{ message.provider === 'infobip' ? 'Infobip' : l('المزوّد المحلي', 'Local gateway') }}</bdi></p>
            <RouterLink v-if="message.ref && byRef(message.ref)?.receiptNo" :to="to(`receipt/${byRef(message.ref)?.receiptNo}`)" class="link inline-flex min-h-11 items-center">{{ l('اعرض الإيصال', 'View receipt') }}</RouterLink>
          </li>
        </ul>
      </template>
    </div>
  </section>
</template>

<style scoped>
.inbox { margin-top: 22px; }
.panel { padding: 22px; }
.messages { margin-top: 16px; }
.messages li { padding-block: 12px; border-top: 1px solid var(--color-stone-400); }
</style>
