import { call, ServiceError } from './api'
import { withCheckout } from './flows'
import { requireAdmin, requireWorkspace } from './workspaceIdentity'
import { makeRef } from '@/stores/refs'
import { persisted, refreshPersisted } from '@/stores/persist'
import { useTransactions } from '@/stores/useTransactions'
import { useAudit } from '@/stores/useAudit'

export interface CashSession {
  id: string
  operator: string
  openedAt: string
  opening: number
  status: 'open' | 'closed' | 'review'
  closing?: {
    at: string
    expected: number
    deposited: number
    difference: number
    reference: string
    evidence: { name: string; image: string }
  }
  reviewed?: { actor: string; at: string; note: string }
}

const sessions = persisted<CashSession[]>('cash-sessions', [])
const amountInFils = (value: number) => Math.round(value * 1000)
const validAmount = (value: number) => Number.isFinite(value) && value >= 0 && value <= 1_000_000

export function useCashDesk() {
  const { transactions, refresh } = useTransactions()
  const { record } = useAudit()
  const openFor = (operator: string) => sessions.value.find((entry) => entry.operator === operator && entry.status === 'open')
  const paymentsFor = (id: string) => transactions.value.filter((tx) => tx.cashSessionId === id && tx.payMethod === 'cash')
  const expected = (id: string) => paymentsFor(id).filter((tx) => tx.status === 'confirmed')
    .reduce((sum, tx) => sum + amountInFils(tx.amount), 0) / 1000

  function open(opening: number) {
    const actor = requireWorkspace('agent')
    if (!validAmount(opening)) throw new ServiceError('CASH_SESSION', 'Enter a valid opening balance.')
    return withCheckout(() => call('CashDesk', 'session.open', { opening, operator: actor.id }, () => {
      refreshPersisted(sessions)
      if (requireWorkspace('agent').id !== actor.id) throw new ServiceError('WORKSPACE_AUTH', 'The operator changed.')
      if (openFor(actor.id)) throw new ServiceError('CASH_SESSION', 'This operator already has an open session.')
      const session: CashSession = { id: makeRef('CSH'), operator: actor.id, openedAt: new Date().toISOString(), opening, status: 'open' }
      sessions.value = [session, ...sessions.value]
      record(actor.id, 'cash.open', session.id)
      return session
    }, { channel: 'agent' }))
  }

  function close(id: string, deposited: number, reference: string, evidence: NonNullable<CashSession['closing']>['evidence']) {
    const actor = requireWorkspace('agent')
    if (!validAmount(deposited) || !reference.trim() || !evidence?.image) throw new ServiceError('CASH_SESSION', 'Enter the deposit and attach its evidence.')
    return withCheckout(() => call('CashDesk', 'session.close', { id, deposited, reference: reference.trim() }, () => {
      refreshPersisted(sessions)
      refresh()
      if (requireWorkspace('agent').id !== actor.id) throw new ServiceError('WORKSPACE_AUTH', 'The operator changed.')
      const session = openFor(actor.id)
      if (session?.id !== id || paymentsFor(id).some((tx) => ['initiated', 'pending'].includes(tx.status))) {
        throw new ServiceError('CASH_SESSION', 'Settle the cash payments before closing this session.')
      }
      const total = expected(id)
      const difference = (amountInFils(deposited) - amountInFils(total)) / 1000
      const closed: CashSession = {
        ...session, status: difference === 0 ? 'closed' : 'review',
        closing: { at: new Date().toISOString(), expected: total, deposited, difference, reference: reference.trim(), evidence },
      }
      sessions.value = sessions.value.map((entry) => entry.id === id ? closed : entry)
      record(actor.id, difference === 0 ? 'cash.close' : 'cash.exception-raised', id, `JOD ${difference.toFixed(3)}`)
      return { id, status: closed.status, expected: total, difference }
    }, { channel: 'agent', idempotencyKey: `cash-close-${id}` }))
  }

  function review(id: string, note: string) {
    return withCheckout(() => call('CashDesk', 'session.review', { id, note: note.trim() }, () => {
      const actor = requireAdmin('finance')
      refreshPersisted(sessions)
      const pending = sessions.value.find((entry) => entry.id === id)
      if (!pending?.closing || pending.status !== 'review' || !note.trim()) throw new ServiceError('CASH_SESSION', 'Choose an exception and enter a review note.')
      const reviewed = { actor: actor.id, at: new Date().toISOString(), note: note.trim() }
      sessions.value = sessions.value.map((entry) => entry.id === id ? { ...entry, status: 'closed', reviewed } : entry)
      record(actor.id, 'cash.exception-reviewed', id, reviewed.note)
      return { id, status: 'closed' }
    }, { channel: 'admin', idempotencyKey: `cash-review-${id}` }))
  }

  return { sessions, openFor, expected, open, close, review, refresh: () => refreshPersisted(sessions) }
}
