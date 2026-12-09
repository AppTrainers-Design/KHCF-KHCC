import { call, ServiceError } from './api'
import { send } from './notify'
import { persisted } from '@/stores/persist'
import { ref } from 'vue'

/**
 * Sign-in by one-time code to the phone on record. In the demo the code is fixed and shown on screen;
 * the live platform sends a random code through the messaging provider and expires it in minutes.
 */
export const DEMO_OTP = '246810'
const session = persisted<{ phone: string; since: string } | null>('account-session', null)
const challenge = ref<{ phone: string; expires: number } | null>(null)

export function accountPhone(value: string) {
  const digits = value.replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15)).replace(/\D/g, '')
  return digits.replace(/^(?:00)?962(?=7\d{8}$)/, '0')
}

export function useIdentity() {
  async function sendOtp(phone: string) {
    const target = accountPhone(phone)
    await call('Identity', 'otp.send', { phone: target.replace(/\d(?=\d{3})/g, '•'), ttlSeconds: 300 }, () => {
      if (target.length < 7 || target.length > 15) throw new ServiceError('PHONE_INVALID', 'Enter a valid phone number.')
      return { sent: true, ttlSeconds: 300 }
    })
    await send('sms', target, 'otp', `KHCF: your demo sign-in code is ${DEMO_OTP}.`)
    challenge.value = { phone: target, expires: Date.now() + 300_000 }
  }
  async function verifyOtp(phone: string, code: string) {
    const target = accountPhone(phone)
    return call('Identity', 'otp.verify', { phone: target.replace(/\d(?=\d{3})/g, '•'), code: '••••••' }, () => {
      if (challenge.value?.phone !== target || challenge.value.expires <= Date.now()) throw new ServiceError('OTP_EXPIRED', 'Request a new code.')
      if (accountPhone(code) !== DEMO_OTP) throw new ServiceError('OTP_INVALID', 'The code is not correct.')
      challenge.value = null
      session.value = { phone: target, since: new Date().toISOString() }
      return { verified: true }
    })
  }
  const signOut = () => (session.value = null)
  return { session, sendOtp, verifyOtp, signOut }
}
