import { call, ServiceError } from './api'
import { DEMO_OTP } from './identity'
import { persisted, refreshPersisted } from '@/stores/persist'
import { useAudit } from '@/stores/useAudit'
import { partners } from './referral'

export type Workspace = 'agent' | 'partner'
type WorkspaceAccount = { id: string; ar: string; en: string; role: Workspace; expires?: string }

const accounts: WorkspaceAccount[] = [
  { id: 'field-amman', ar: 'موظف عمّان', en: 'Amman field employee', role: 'agent' },
  { id: 'volunteer-amman', ar: 'متطوّع الفعالية', en: 'Event volunteer', role: 'agent', expires: '2026-12-12T18:00:00+03:00' },
  { id: 'expired-volunteer', ar: 'متطوّع منتهي الصلاحية', en: 'Expired volunteer', role: 'agent', expires: '2026-12-08T18:00:00+03:00' },
  ...Object.entries(partners).map(([id, { ar, en }]): WorkspaceAccount => ({ id, ar, en, role: 'partner' })),
]
export const WORKSPACE_PASSWORD = 'KHCF-demo'

const sessions = persisted<Partial<Record<Workspace, { id: string; expires: number }>>>('workspace-sessions', {})
const challenges: Partial<Record<Workspace, { id: string; expires: number }>> = {}

function activeAccount(role: Workspace, id: string, time: number) {
  return accounts.find((account) => account.role === role && account.id === id && (!account.expires || Date.parse(account.expires) > time))
}

export function workspaceAccount(role: Workspace, time = Date.now()) {
  const session = sessions.value[role]
  return session && session.expires > time ? activeAccount(role, session.id, time) : undefined
}

export function requireWorkspace(role: Workspace) {
  refreshPersisted(sessions)
  const account = workspaceAccount(role)
  if (!account) throw new ServiceError('WORKSPACE_AUTH', 'Sign in to the workspace again.')
  return account
}

export function useWorkspaceIdentity(role: Workspace) {
  const { record } = useAudit()
  const options = { channel: role }

  function begin(id: string, password: string) {
    const username = id.trim().toLowerCase()
    delete challenges[role]
    return call('Identity', 'workspace.password', { role, username }, () => {
      const account = accounts.find((item) => item.role === role && item.id === username)
      if (!account || password !== WORKSPACE_PASSWORD) throw new ServiceError('WORKSPACE_CREDENTIALS', 'Check the username and password.')
      if (account.expires && Date.parse(account.expires) <= Date.now()) throw new ServiceError('WORKSPACE_EXPIRED', 'The temporary account has expired.')
      challenges[role] = { id: account.id, expires: Date.now() + 300_000 }
      return { next: 'otp', ttlSeconds: 300 }
    }, options)
  }

  function verify(id: string, otp: string) {
    return call('Identity', 'workspace.otp', { role, username: id }, () => {
      const now = Date.now()
      const challenge = challenges[role]
      const account = activeAccount(role, id.trim().toLowerCase(), now)
      if (!challenge || challenge.id !== account?.id || now >= challenge.expires) throw new ServiceError('OTP_EXPIRED', 'Start sign-in again.')
      if (otp.trim() !== DEMO_OTP) throw new ServiceError('OTP_INVALID', 'Check the code and try again.')
      delete challenges[role]
      refreshPersisted(sessions)
      sessions.value = { ...sessions.value, [role]: { id: account.id, expires: Math.min(now + 8 * 3600_000, account.expires ? Date.parse(account.expires) : Infinity) } }
      record(account.id, 'workspace.sign-in', role)
      return { signedIn: true }
    }, options)
  }

  function signOut() {
    refreshPersisted(sessions)
    const entry = sessions.value[role]
    if (!entry) return
    const next = { ...sessions.value }
    delete next[role]
    sessions.value = next
    record(entry.id, 'workspace.sign-out', role)
  }

  return { accounts: accounts.filter((account) => account.role === role), begin, verify, signOut }
}
