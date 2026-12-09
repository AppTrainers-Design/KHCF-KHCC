import { persisted, refreshPersisted } from '@/stores/persist'

/**
 * The shared service layer every channel calls (web, app, agent, partner). In the live platform
 * these are server-side integrations; here each call is simulated, timed and written to an API log
 * the evaluator can open from the ribbon, with its correlation ID and idempotency key.
 */
export type System = 'ERP' | 'HyperPay' | 'eFAWATEERCOM' | 'CliQ' | 'Notify' | 'Identity' | 'Referral' | 'CashDesk' | 'POS' | 'CMS' | 'Platform' | 'Directory' | 'Handoff'
export type Channel = 'web' | 'app' | 'agent' | 'partner' | 'admin'

export interface ApiCall {
  id: string
  at: string
  system: System
  op: string
  request: unknown
  response: unknown
  ok: boolean
  ms: number
  correlationId: string
  idempotencyKey?: string
  channel: Channel
}

export class ServiceError extends Error {
  constructor(
    public code: string,
    message: string,
  ) {
    super(message)
  }
}

const log = persisted<ApiCall[]>('api-log', [])

export function useApiLog() {
  return { log, clear: () => (log.value = []) }
}

export const rid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 10)}`
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export interface CallOptions {
  correlationId?: string
  idempotencyKey?: string
  channel?: Channel
}

export async function call<T>(
  system: System,
  op: string,
  request: unknown,
  run: () => T | Promise<T>,
  opts: CallOptions & { logResponse?: (value: T) => unknown } = {},
): Promise<T> {
  const started = performance.now()
  const correlationId = opts.correlationId ?? rid('corr')
  await sleep(280 + Math.random() * 360)
  const entry = (ok: boolean, response: unknown): ApiCall => ({
    id: rid('call'),
    at: new Date().toISOString(),
    system,
    op,
    request,
    response,
    ok,
    ms: Math.round(performance.now() - started),
    correlationId,
    idempotencyKey: opts.idempotencyKey,
    channel: opts.channel ?? 'web',
  })
  try {
    const response = await run()
    refreshPersisted(log)
    log.value = [entry(true, opts.logResponse ? opts.logResponse(response) : response), ...log.value].slice(0, 200)
    return response
  } catch (e) {
    const err = e instanceof ServiceError ? { code: e.code, message: e.message } : { code: 'INTERNAL', message: String(e) }
    refreshPersisted(log)
    log.value = [entry(false, { error: err }), ...log.value].slice(0, 200)
    throw e
  }
}
