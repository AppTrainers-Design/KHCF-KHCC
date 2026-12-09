import { call, ServiceError } from './api'
import { DEMO_OTP } from './identity'
import { persisted, refreshPersisted } from '@/stores/persist'
import { useAudit } from '@/stores/useAudit'
import { partners } from './referral'
import { adminRoles, type AdminCapability, type AdminRole } from '@/data/adminAccess'

export type Workspace = 'agent' | 'partner' | 'admin'
type WorkspaceAccount = { id: string; ar: string; en: string; role: Workspace; expires?: string; adminRole?: AdminRole }

const accounts: WorkspaceAccount[] = [
  { id: 'field-amman', ar: 'موظف عمّان', en: 'Amman field employee', role: 'agent' },
  { id: 'volunteer-amman', ar: 'متطوّع الفعالية', en: 'Event volunteer', role: 'agent', expires: '2026-12-12T18:00:00+03:00' },
  { id: 'expired-volunteer', ar: 'متطوّع منتهي الصلاحية', en: 'Expired volunteer', role: 'agent', expires: '2026-12-08T18:00:00+03:00' },
  ...Object.entries(partners).map(([id, { ar, en }]): WorkspaceAccount => ({ id, ar, en, role: 'partner' })),
  ...Object.entries(adminRoles).map(([adminRole, { ar, en }]): WorkspaceAccount => ({ id: `admin-${adminRole}`, ar, en, role: 'admin', adminRole: adminRole as AdminRole })),
]
export const WORKSPACE_PASSWORD = 'KHCF-demo'

const sessions = persisted<Partial<Record<Workspace, { id: string; expires: number }>>>('workspace-sessions', {})
const overrides = persisted<Partial<Record<string, { disabled?: boolean; adminRole?: AdminRole }>>>('workspace-access', {})
const challenges: Partial<Record<Workspace, { id: string; expires: number }>> = {}

function activeAccount(role: Workspace, id: string, time: number) {
  const account = accounts.find((item) => item.role === role && item.id === id)
  const settings = overrides.value[id]
  if (!account || settings?.disabled || (account.expires && Date.parse(account.expires) <= time)) return
  return { ...account, adminRole: settings?.adminRole ?? account.adminRole }
}

export function workspaceAccount(role: Workspace, time = Date.now()) {
  const session = sessions.value[role]
  return session && session.expires > time ? activeAccount(role, session.id, time) : undefined
}

export function requireWorkspace(role: Workspace) {
  refreshPersisted(sessions, overrides)
  const account = workspaceAccount(role)
  if (!account) throw new ServiceError('WORKSPACE_AUTH', 'Sign in to the workspace again.')
  return account
}

export function hasPermission(account: Pick<WorkspaceAccount, 'adminRole'> | undefined, permission: AdminCapability) {
  if (!account?.adminRole) return false
  const permissions: AdminCapability[] = adminRoles[account.adminRole].permissions
  return permissions.includes(permission)
}

export function requireAdmin(permission: AdminCapability) {
  const actor = requireWorkspace('admin')
  if (!hasPermission(actor, permission)) throw new ServiceError('ADMIN_FORBIDDEN', 'This role does not have permission.')
  return actor
}

export function useUserDirectory() {
  const { record } = useAudit()
  const entries = () => accounts.map((account) => ({
    ...account,
    ...overrides.value[account.id],
    signedIn: sessions.value[account.role]?.id === account.id && !!workspaceAccount(account.role),
  }))
  function update(id: string, action: { disabled?: boolean; adminRole?: AdminRole; revoke?: true }) {
    return call('Identity', 'workspace.access-update', { id, ...action }, () => {
      const actor = requireAdmin('users')
      const entry = accounts.find((account) => account.id === id)
      if (!entry || actor.id === id || (action.adminRole && entry.role !== 'admin')) throw new ServiceError('ADMIN_FORBIDDEN', 'This account cannot be modified by this operation.')
      if (action.disabled !== undefined || action.adminRole) {
        const { disabled, adminRole } = overrides.value[id] ?? {}
        overrides.value = { ...overrides.value, [id]: { disabled: action.disabled ?? disabled, adminRole: action.adminRole ?? adminRole } }
      }
      if (sessions.value[entry.role]?.id === id) {
        const next = { ...sessions.value }
        delete next[entry.role]
        sessions.value = next
      }
      record(actor.id, action.revoke ? 'workspace.revoke' : 'workspace.access-update', id)
      return { id, updated: true }
    }, { channel: 'admin' })
  }
  return { entries, update }
}

export function useWorkspaceIdentity(role: Workspace) {
  const { record } = useAudit()
  const options = { channel: role }

  function begin(id: string, password: string) {
    const username = id.trim().toLowerCase()
    delete challenges[role]
    return call('Identity', 'workspace.password', { role, username }, () => {
      refreshPersisted(overrides)
      const account = accounts.find((item) => item.role === role && item.id === username)
      if (!account || password !== WORKSPACE_PASSWORD) throw new ServiceError('WORKSPACE_CREDENTIALS', 'Check the username and password.')
      if (overrides.value[username]?.disabled) throw new ServiceError('WORKSPACE_DISABLED', 'This demo account is disabled.')
      if (account.expires && Date.parse(account.expires) <= Date.now()) throw new ServiceError('WORKSPACE_EXPIRED', 'The temporary account has expired.')
      challenges[role] = { id: account.id, expires: Date.now() + 300_000 }
      return { next: 'otp', ttlSeconds: 300 }
    }, options)
  }

  function verify(id: string, otp: string) {
    return call('Identity', 'workspace.otp', { role, username: id }, () => {
      const now = Date.now()
      refreshPersisted(overrides)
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
