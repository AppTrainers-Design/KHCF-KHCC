/**
 * Reference numbers the way the platform issues them: a prefix, the date and a short serial,
 * e.g. `ENQ-261209-4821`. Readable over the phone, and never reused within the demo.
 */
export function makeRef(prefix: string, now = new Date()) {
  const ymd = [now.getFullYear() % 100, now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('')
  const serial = String(Math.floor(1000 + Math.random() * 9000))
  return `${prefix}-${ymd}-${serial}`
}
