import { ref } from 'vue'
import {
  GATE_DISABLED,
  GATE_REMEMBER_DAYS,
  GATE_STORAGE_KEY,
  SITE_PASSWORD,
} from '@/config/gate.js'

const REMEMBER_MS = GATE_REMEMBER_DAYS * 24 * 60 * 60 * 1000

// Storage throws in Safari private mode, so every access is guarded.
function readStore(store) {
  try {
    const raw = store.getItem(GATE_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeStore(store, value) {
  try {
    store.setItem(GATE_STORAGE_KEY, JSON.stringify(value))
  } catch {
    /* unavailable storage just means the gate asks again next time */
  }
}

function clearStores() {
  try {
    sessionStorage.removeItem(GATE_STORAGE_KEY)
    localStorage.removeItem(GATE_STORAGE_KEY)
  } catch {
    /* nothing to clear */
  }
}

function hasValidUnlock() {
  if (GATE_DISABLED) return true

  const session = readStore(sessionStorage)
  if (session?.v === 1) return true

  const remembered = readStore(localStorage)
  if (remembered?.v === 1 && Date.now() - remembered.at < REMEMBER_MS) return true

  return false
}

// Module-level state, the same singleton pattern useAskDuart uses.
const isUnlocked = ref(hasValidUnlock())

function unlock(input, remember = false) {
  if (input !== SITE_PASSWORD) return false

  const record = { v: 1, at: Date.now() }
  writeStore(remember ? localStorage : sessionStorage, record)
  isUnlocked.value = true
  return true
}

function lock() {
  clearStores()
  isUnlocked.value = false
}

export function useSiteGate() {
  return { isUnlocked, unlock, lock }
}
