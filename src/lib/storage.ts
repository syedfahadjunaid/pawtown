import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

/** Everything Pawtown saves in the browser lives under this prefix. */
export const STORAGE_PREFIX = 'pawtown:v1:'

/** The part of localStorage we use, so tests can pass in a fake. */
export interface StoreLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

let cached: StoreLike | null | undefined

/** localStorage if it is available and writable, otherwise null (private mode, tests…). */
export function browserStore(): StoreLike | null {
  if (cached !== undefined) return cached
  try {
    const store = window.localStorage
    const probe = `${STORAGE_PREFIX}__probe`
    store.setItem(probe, '1')
    store.removeItem(probe)
    cached = store
  } catch {
    cached = null
  }
  return cached
}

/**
 * Read a saved value. `parse` may tidy up or reject what it finds; anything
 * missing, broken or rejected gives back the fallback.
 */
export function loadJSON<T>(
  key: string,
  fallback: T,
  parse?: (raw: unknown) => T,
  store: StoreLike | null = browserStore(),
): T {
  if (!store) return fallback
  try {
    const text = store.getItem(STORAGE_PREFIX + key)
    if (text === null) return fallback
    const raw: unknown = JSON.parse(text)
    return parse ? parse(raw) : (raw as T)
  } catch {
    return fallback
  }
}

/** Save a value. Returns false if the browser refused (storage full or blocked). */
export function saveJSON(key: string, value: unknown, store: StoreLike | null = browserStore()): boolean {
  if (!store) return false
  try {
    store.setItem(STORAGE_PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

/** Like useState, but the value is remembered in the browser between visits. */
export function useStoredState<T>(
  key: string,
  fallback: T,
  parse?: (raw: unknown) => T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => loadJSON(key, fallback, parse))
  useEffect(() => {
    saveJSON(key, value)
  }, [key, value])
  return [value, setValue]
}
