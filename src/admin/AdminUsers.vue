<script setup lang="ts">
import { computed, ref } from 'vue'
import { useUserDirectory, workspaceAccount } from '@/services/workspaceIdentity'
import { adminRoles, type AdminRole } from '@/data/adminAccess'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'

const { entries, update } = useUserDirectory()
const explain = useServiceError()
const { l, tx, locale } = useLocalized()
const users = computed(entries)
const actor = computed(() => workspaceAccount('admin'))
const busy = ref(false)
const error = ref('')
async function change(id: string, data: Parameters<typeof update>[1]) {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try { await update(id, data) }
  catch (e) { error.value = explain(e) }
  finally { busy.value = false }
}
const until = (value: string) => new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-JO-u-nu-latn' : 'en-JO', { dateStyle: 'medium', timeZone: 'Asia/Amman' }).format(new Date(value))
</script>

<template>
  <section class="stone admin-panel">
    <div class="admin-table">
      <table>
        <thead><tr><th scope="col">{{ l('الحساب', 'Account') }}</th><th scope="col">{{ l('الدور', 'Role') }}</th><th scope="col">{{ l('الحالة', 'Status') }}</th><th scope="col">{{ l('الإجراءات', 'Actions') }}</th></tr></thead>
        <tbody>
          <tr v-for="entry in users" :key="entry.id">
            <td>{{ tx(entry) }}<p v-if="entry.expires" class="text-sm text-ink-700">{{ until(entry.expires) }}</p></td>
            <td>
              <select v-if="entry.adminRole" class="field" :aria-label="l('دور', 'Role for') + ' ' + tx(entry)" :value="entry.adminRole" :disabled="busy || actor?.id === entry.id" @change="change(entry.id, { adminRole: ($event.target as HTMLSelectElement).value as AdminRole })">
                <option v-for="(role, key) in adminRoles" :key="key" :value="key">{{ tx(role) }}</option>
              </select>
              <span v-else>{{ entry.role === 'agent' ? l('وكيل', 'Agent') : l('وسيط', 'Partner') }}</span>
            </td>
            <td>{{ entry.disabled ? l('موقوف', 'Disabled') : entry.expires && Date.parse(entry.expires) <= Date.now() ? l('منتهي الصلاحية', 'Expired') : entry.signedIn ? l('جلسة مفتوحة', 'Signed in') : l('متاح', 'Available') }}</td>
            <td><div v-if="actor?.id !== entry.id" class="flex flex-wrap gap-2">
              <button type="button" class="btn btn-line" :disabled="busy" @click="change(entry.id, { disabled: !entry.disabled })">{{ entry.disabled ? l('فعّل الحساب', 'Enable account') : l('أوقف الحساب', 'Disable account') }}</button>
              <button v-if="entry.signedIn" type="button" class="link min-h-11" :disabled="busy" @click="change(entry.id, { revoke: true })">{{ l('أنه الجلسة', 'Revoke session') }}</button>
            </div></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-if="error" class="mt-3 text-err-700" role="alert">{{ error }}</p>
  </section>
</template>
