import { ref, watch, type Ref } from 'vue'

export const STORAGE_PREFIX = 'khcf-demo:v1:'
const readers = new WeakMap<object, () => void>()

/** Refresh before a shared operation that waited for another tab to finish writing. */
export function refreshPersisted(...states: Ref[]) {
  states.forEach((state) => readers.get(state)?.())
}

/**
 * A ref mirrored to localStorage, so the demo keeps its state across reloads and resets cleanly.
 * Every open tab stays in step: a payment made in one tab (the customer's phone) updates the
 * agent's tab and the admin panel in the others, the way the live platform's shared services would.
 */
export function persisted<T>(key: string, initial: T): Ref<T> {
  const storageKey = STORAGE_PREFIX + key
  let start = initial
  try {
    const raw = localStorage.getItem(storageKey)
    if (raw) start = JSON.parse(raw) as T
  } catch {
    /* storage unavailable: keep the in-memory default */
  }
  const state = ref(start) as Ref<T>
  let applyingRemote = false
  let canRefresh = true
  let lastRaw = JSON.stringify(start)

  watch(
    state,
    (value) => {
      if (applyingRemote) return
      try {
        const raw = JSON.stringify(value)
        localStorage.setItem(storageKey, raw)
        lastRaw = raw
        canRefresh = true
      } catch {
        canRefresh = false
      }
    },
    { deep: true, flush: 'sync' },
  )

  function sync() {
    if (!canRefresh) return
    applyingRemote = true
    try {
      const raw = localStorage.getItem(storageKey)
      const identity = raw ?? JSON.stringify(initial)
      if (identity === lastRaw) return
      state.value = raw ? (JSON.parse(raw) as T) : structuredClone(initial)
      lastRaw = identity
    } catch {
      /* ignore malformed values */
    } finally {
      applyingRemote = false
    }
  }

  readers.set(state, sync)
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) sync()
  })

  return state
}

/** Clears every demo key (the guide's "reset the demo" button). */
export function resetDemo() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(STORAGE_PREFIX))
    .forEach((k) => localStorage.removeItem(k))
}
