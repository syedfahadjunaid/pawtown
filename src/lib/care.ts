import type { Mood, Pet } from '../types'
import { clamp } from './util'

/** How a pet is doing right now. Each meter runs from 0 to 100. */
export interface Meters {
  tummy: number
  joy: number
  energy: number
  /** When these numbers were last worked out (milliseconds since 1970). */
  at: number
}

export type CareAction = 'feed' | 'pet' | 'play' | 'nap'
export type Refusal = 'full' | 'tired' | 'wired'

export interface ActionResult {
  meters: Meters
  ok: boolean
  refusal?: Refusal
}

const HOUR = 3_600_000

/** Change per hour while nobody is looking: pets get hungry and bored, and rest up. */
export const RATES = { tummy: -7, joy: -4, energy: 6 }

/** Time alone never drops a meter below this, so no pet is ever left miserable. */
export const FLOORS = { tummy: 12, joy: 18 }

export function initialMeters(pet: Pet, now: number): Meters {
  return { tummy: 62, joy: 68, energy: clamp(35 + pet.stats.energy * 10, 0, 100), at: now }
}

function drift(value: number, perHour: number, hours: number, floor: number): number {
  if (perHour >= 0) return Math.min(100, value + perHour * hours)
  // Never push the value up, and never let time alone take it under the floor.
  return Math.max(Math.min(value, floor), value + perHour * hours)
}

/** Bring meters up to date for the time that has passed since they were saved. */
export function decay(meters: Meters, now: number): Meters {
  const hours = clamp((now - meters.at) / HOUR, 0, 72)
  return {
    tummy: drift(meters.tummy, RATES.tummy, hours, FLOORS.tummy),
    joy: drift(meters.joy, RATES.joy, hours, FLOORS.joy),
    energy: drift(meters.energy, RATES.energy, hours, 0),
    at: now,
  }
}

function tidy(meters: Meters): Meters {
  return {
    tummy: clamp(meters.tummy, 0, 100),
    joy: clamp(meters.joy, 0, 100),
    energy: clamp(meters.energy, 0, 100),
    at: meters.at,
  }
}

/** Feed, pet, play with or tuck in a pet. Some actions are refused politely. */
export function applyAction(meters: Meters, action: CareAction, now: number): ActionResult {
  const m = decay(meters, now)
  switch (action) {
    case 'feed':
      if (m.tummy >= 95) return { meters: m, ok: false, refusal: 'full' }
      return { ok: true, meters: tidy({ ...m, tummy: m.tummy + 28, joy: m.joy + 4 }) }
    case 'pet':
      return { ok: true, meters: tidy({ ...m, joy: m.joy + 14 }) }
    case 'play':
      if (m.energy < 15) return { meters: m, ok: false, refusal: 'tired' }
      return { ok: true, meters: tidy({ ...m, joy: m.joy + 18, energy: m.energy - 22, tummy: m.tummy - 8 }) }
    case 'nap':
      if (m.energy > 85) return { meters: m, ok: false, refusal: 'wired' }
      return { ok: true, meters: tidy({ ...m, energy: m.energy + 40, tummy: m.tummy - 4 }) }
  }
}

/** The face a pet pulls for its current meters. */
export function moodFor(meters: Meters): Mood {
  if (meters.energy < 25) return 'sleepy'
  if (meters.tummy < 30) return 'hungry'
  if (meters.joy >= 80) return 'excited'
  return 'happy'
}
