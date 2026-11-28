import { ref } from 'vue'
import {
  ACCESS_DISABLED,
  ACCESS_REMEMBER_DAYS,
  ACCESS_STORAGE_KEY,
  DEFAULT_PROJECT_PASSWORD,
} from '@/config/access.js'
import { projects } from '@/data/projects.js'

const REMEMBER_MS = ACCESS_REMEMBER_DAYS * 24 * 60 * 60 * 1000

function findProject(slug) {
  return projects.find((project) => project.slug === slug) || null
}

export function isProjectLocked(slug) {
  if (ACCESS_DISABLED) return false
  return Boolean(findProject(slug)?.locked)
}

function passwordFor(slug) {
  return findProject(slug)?.password || DEFAULT_PROJECT_PASSWORD
}

// Storage throws in Safari private mode, so every access is guarded. The record
// holds slugs and the moment they were unlocked — never the code itself.
function readStore(store) {
  try {
    const parsed = JSON.parse(store.getItem(ACCESS_STORAGE_KEY))
    return parsed?.v === 1 && parsed.slugs ? parsed.slugs : {}
  } catch {
    return {}
  }
}

function writeStore(store, slugs) {
  try {
    store.setItem(ACCESS_STORAGE_KEY, JSON.stringify({ v: 1, slugs }))
  } catch {
    /* unavailable storage just means the code is asked for again next time */
  }
}

function loadGranted() {
  // The session store lasts as long as the tab, so it needs no expiry; the
  // remembered one does.
  const slugs = Object.keys(readStore(sessionStorage))

  const remembered = readStore(localStorage)
  Object.entries(remembered).forEach(([slug, at]) => {
    if (Date.now() - at < REMEMBER_MS && !slugs.includes(slug)) slugs.push(slug)
  })

  return slugs
}

// Module-level state, the same singleton pattern useAskDuart uses.
const granted = ref(loadGranted())

function hasAccess(slug) {
  if (!isProjectLocked(slug)) return true
  return granted.value.includes(slug)
}

function unlock(slug, input, remember = false) {
  if (input !== passwordFor(slug)) return false

  const store = remember ? localStorage : sessionStorage
  const slugs = readStore(store)
  slugs[slug] = Date.now()
  writeStore(store, slugs)

  if (!granted.value.includes(slug)) granted.value = [...granted.value, slug]
  return true
}

function lockAll() {
  try {
    sessionStorage.removeItem(ACCESS_STORAGE_KEY)
    localStorage.removeItem(ACCESS_STORAGE_KEY)
  } catch {
    /* nothing to clear */
  }
  granted.value = []
}

export function useProjectAccess() {
  return { granted, hasAccess, isProjectLocked, unlock, lockAll }
}
