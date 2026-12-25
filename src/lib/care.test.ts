import { describe, expect, it } from 'vitest'
import { RESIDENTS } from '../data/pets'
import { REACTIONS, REFUSALS } from '../data/reactions'
import { applyAction, decay, FLOORS, initialMeters, moodFor, type CareAction, type Meters } from './care'
import { reactionFor } from './careText'
import { mulberry32 } from './util'

const HOUR = 3_600_000
const at = (tummy: number, joy: number, energy: number): Meters => ({ tummy, joy, energy, at: 0 })

describe('meters over time', () => {
  it('start somewhere sensible, with lively pets having more energy', () => {
    const lazy = initialMeters(RESIDENTS.find((p) => p.id === 'pepper')!, 0)
    const lively = initialMeters(RESIDENTS.find((p) => p.id === 'miso')!, 0)
    expect(lively.energy).toBeGreaterThan(lazy.energy)
    for (const m of [lazy, lively]) {
      for (const value of [m.tummy, m.joy, m.energy]) {
        expect(value).toBeGreaterThanOrEqual(0)
        expect(value).toBeLessThanOrEqual(100)
      }
    }
  })

  it('get hungrier and bored, but more rested', () => {
    const later = decay(at(60, 60, 40), 2 * HOUR)
    expect(later.tummy).toBe(46)
    expect(later.joy).toBe(52)
    expect(later.energy).toBe(52)
    expect(later.at).toBe(2 * HOUR)
  })

  it('never fall below the floor, however long you are away', () => {
    const later = decay(at(60, 60, 40), 500 * HOUR)
    expect(later.tummy).toBe(FLOORS.tummy)
    expect(later.joy).toBe(FLOORS.joy)
    expect(later.energy).toBe(100)
  })

  it('never rise because of the floor', () => {
    expect(decay(at(5, 5, 50), HOUR).tummy).toBe(5)
    expect(decay(at(5, 5, 50), HOUR).joy).toBe(5)
  })

  it('ignore clocks that run backwards', () => {
    const m: Meters = { tummy: 50, joy: 50, energy: 50, at: 10 * HOUR }
    expect(decay(m, 0)).toEqual({ tummy: 50, joy: 50, energy: 50, at: 0 })
  })
})

describe('looking after a pet', () => {
  it('feeding fills the tummy', () => {
    const result = applyAction(at(40, 50, 50), 'feed', 0)
    expect(result.ok).toBe(true)
    expect(result.meters.tummy).toBe(68)
    expect(result.meters.joy).toBe(54)
  })

  it('a full pet refuses food', () => {
    const result = applyAction(at(97, 50, 50), 'feed', 0)
    expect(result).toMatchObject({ ok: false, refusal: 'full' })
    expect(result.meters.tummy).toBe(97)
  })

  it('petting always works and tops out at 100', () => {
    const result = applyAction(at(50, 95, 50), 'pet', 0)
    expect(result.ok).toBe(true)
    expect(result.meters.joy).toBe(100)
  })

  it('playing is fun but tiring', () => {
    const result = applyAction(at(50, 50, 50), 'play', 0)
    expect(result.meters).toMatchObject({ joy: 68, energy: 28, tummy: 42 })
  })

  it('a tired pet will not play, and a lively pet will not nap', () => {
    expect(applyAction(at(50, 50, 10), 'play', 0)).toMatchObject({ ok: false, refusal: 'tired' })
    expect(applyAction(at(50, 50, 90), 'nap', 0)).toMatchObject({ ok: false, refusal: 'wired' })
  })

  it('a nap restores energy', () => {
    expect(applyAction(at(50, 50, 20), 'nap', 0).meters.energy).toBe(60)
  })

  it('keeps every meter between 0 and 100 whatever you do', () => {
    const actions: CareAction[] = ['feed', 'pet', 'play', 'nap']
    const rng = mulberry32(9)
    let m = at(50, 50, 50)
    for (let i = 0; i < 500; i++) {
      m = applyAction(m, actions[Math.floor(rng() * actions.length)], i * 60_000).meters
      for (const value of [m.tummy, m.joy, m.energy]) {
        expect(value).toBeGreaterThanOrEqual(0)
        expect(value).toBeLessThanOrEqual(100)
      }
    }
  })
})

describe('moods', () => {
  it('follow the meters, with sleepiness winning over hunger', () => {
    expect(moodFor(at(50, 50, 10))).toBe('sleepy')
    expect(moodFor(at(10, 50, 10))).toBe('sleepy')
    expect(moodFor(at(10, 50, 50))).toBe('hungry')
    expect(moodFor(at(50, 90, 50))).toBe('excited')
    expect(moodFor(at(50, 50, 50))).toBe('happy')
  })
})

describe('reaction text', () => {
  it('always mentions the pet and leaves no blanks', () => {
    const actions: CareAction[] = ['feed', 'pet', 'play', 'nap']
    for (const pet of RESIDENTS) {
      for (const action of actions) {
        const happy = reactionFor(pet, action, { ok: true, meters: at(50, 50, 50) }, mulberry32(1))
        expect(happy).toContain(pet.name)
        expect(happy).not.toMatch(/[{}]/)
      }
      const refused = reactionFor(pet, 'feed', { ok: false, refusal: 'full', meters: at(99, 50, 50) })
      expect(refused).toContain(pet.name)
    }
  })

  it('has lines for every action and refusal', () => {
    for (const bank of Object.values(REACTIONS)) expect(bank.any.length).toBeGreaterThan(0)
    for (const lines of Object.values(REFUSALS)) expect(lines.length).toBeGreaterThan(0)
  })
})
