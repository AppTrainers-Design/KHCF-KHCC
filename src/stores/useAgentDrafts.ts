import { persisted, refreshPersisted } from './persist'
import type { Member } from './usePolicies'
import type { TxType } from './useTransactions'

export interface AgentDraft {
  type: TxType
  name: string
  phone: string
  nationalId: string
  age: string | number
  members: { name: string; age: string | number; relation: Exclude<Member['relation'], 'self'> }[]
  policyNo: string
  amount: string | number
  purpose: string
  method: 'cash' | 'pos' | 'link'
  terminal: string
}

const drafts = persisted<Record<string, AgentDraft>>('agent-drafts', {})

export function useAgentDrafts(operator: string) {
  function save(draft: AgentDraft) {
    refreshPersisted(drafts)
    drafts.value = { ...drafts.value, [operator]: JSON.parse(JSON.stringify(draft)) as AgentDraft }
  }
  function remove() {
    refreshPersisted(drafts)
    const remaining = { ...drafts.value }
    delete remaining[operator]
    drafts.value = remaining
  }
  return { drafts, save, remove }
}
