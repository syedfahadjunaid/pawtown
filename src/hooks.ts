import { useEffect, useState } from 'react'
import { useStoredState } from './lib/storage'

/** Set the browser tab title for the current page. */
export function useTitle(title: string): void {
  useEffect(() => {
    document.title = title ? `${title} · Pawtown` : 'Pawtown'
  }, [title])
}

/** The current time, refreshed on a timer so things like hunger can change on screen. */
export function useNow(intervalMs = 30_000): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}

export type Theme = 'light' | 'dark'

/** Day or nap-time theme, remembered between visits. */
export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useStoredState<Theme>('theme', 'light', (raw) => (raw === 'dark' ? 'dark' : 'light'))
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}
