import type { Birthday } from '../types'

/** A random source returning a number in [0, 1). Injectable so tests are repeatable. */
export type Rng = () => number

/** Small seeded random generator, used by the tests. */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function pick<T>(list: readonly T[], rng: Rng = Math.random): T {
  return list[Math.floor(rng() * list.length)]
}

export function shuffle<T>(list: readonly T[], rng: Rng = Math.random): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Stable hash of a string, used to give each pet its own animation rhythm. */
export function hashString(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** Join class names, skipping empty values. */
export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ')
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const

export function formatAge(years: number): string {
  if (years < 1) {
    const months = Math.max(1, Math.round(years * 12))
    return `${months} month${months === 1 ? '' : 's'}`
  }
  const rounded = Math.round(years * 10) / 10
  return `${rounded} year${rounded === 1 ? '' : 's'}`
}

export function formatBirthday(b: Birthday): string {
  return `${b.d} ${MONTHS[b.m - 1] ?? ''}`.trim()
}

export function isBirthdayToday(b: Birthday | undefined, now: Date = new Date()): boolean {
  return !!b && b.d === now.getDate() && b.m === now.getMonth() + 1
}

/** Number of whole local days since 1970, so "of the day" picks change at midnight. */
export function dayIndex(now: Date = new Date()): number {
  return Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000)
}
