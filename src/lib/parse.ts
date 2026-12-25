import type { Pet, SpeciesId, Vibe } from '../types'
import { SPECIES, SPECIES_ORDER } from '../data/species'
import { VIBE_IDS } from '../data/vibes'
import type { Meters } from './care'
import { clamp } from './util'

/**
 * Saved data comes back from the browser as "unknown": it may be old, edited
 * by hand or damaged. These helpers turn it into values the app can trust.
 */

const HEX = /^#[0-9a-f]{6}$/i

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.slice(0, max) : ''
}

function textList(value: unknown, maxItems: number, maxLength: number): string[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLength))
    .filter(Boolean)
    .slice(0, maxItems)
}

function stat(value: unknown): number {
  const n = Math.round(Number(value))
  return Number.isFinite(n) ? clamp(n, 1, 5) : 3
}

function colour(value: unknown, fallback: string): string {
  return typeof value === 'string' && HEX.test(value) ? value.toLowerCase() : fallback
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {}
}

/** Custom pets always have an id starting with this, so they never clash with residents. */
export const CUSTOM_ID_PREFIX = 'my-'

export function parsePet(raw: unknown): Pet | null {
  const r = record(raw)
  const species = r.species as SpeciesId
  const name = text(r.name, 24).trim()
  if (typeof r.id !== 'string' || !r.id.startsWith(CUSTOM_ID_PREFIX)) return null
  if (!SPECIES_ORDER.includes(species) || !name) return null

  const defaults = SPECIES[species].colors
  const colors = record(r.colors)
  const stats = record(r.stats)
  const b = record(r.birthday)
  const d = Number(b.d)
  const m = Number(b.m)
  const hasBirthday = Number.isInteger(d) && Number.isInteger(m) && d >= 1 && d <= 31 && m >= 1 && m <= 12
  const age = Number(r.ageYears)

  return {
    id: r.id,
    name,
    species,
    breed: text(r.breed, 40).trim(),
    ageYears: Number.isFinite(age) ? clamp(age, 0, 150) : 1,
    birthday: hasBirthday ? { d, m } : undefined,
    vibe: VIBE_IDS.includes(r.vibe as Vibe) ? (r.vibe as Vibe) : 'sweet',
    traits: textList(r.traits, 4, 32),
    bio: text(r.bio, 600).trim(),
    likes: textList(r.likes, 8, 60),
    dislikes: textList(r.dislikes, 8, 60),
    favFood: text(r.favFood, 80).trim(),
    favToy: text(r.favToy, 80).trim(),
    catchphrase: text(r.catchphrase, 80).trim(),
    bestFriendId: typeof r.bestFriendId === 'string' && r.bestFriendId ? r.bestFriendId : undefined,
    stats: {
      cuddly: stat(stats.cuddly),
      energy: stat(stats.energy),
      mischief: stat(stats.mischief),
      appetite: stat(stats.appetite),
    },
    colors: {
      fur: colour(colors.fur, defaults.fur),
      fur2: colour(colors.fur2, defaults.fur2),
      accent: colour(colors.accent, defaults.accent),
      spots: Boolean(colors.spots),
    },
    custom: true,
  }
}

export function parsePets(raw: unknown): Pet[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set<string>()
  const pets: Pet[] = []
  for (const item of raw) {
    const pet = parsePet(item)
    if (pet && !seen.has(pet.id)) {
      seen.add(pet.id)
      pets.push(pet)
    }
  }
  return pets
}

export function parseIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return []
  return [...new Set(raw.filter((item): item is string => typeof item === 'string'))]
}

export function parseMeters(raw: unknown): Record<string, Meters> {
  const out: Record<string, Meters> = {}
  for (const [id, value] of Object.entries(record(raw))) {
    const m = record(value)
    const numbers = [m.tummy, m.joy, m.energy, m.at].map(Number)
    if (numbers.every(Number.isFinite)) {
      out[id] = {
        tummy: clamp(numbers[0], 0, 100),
        joy: clamp(numbers[1], 0, 100),
        energy: clamp(numbers[2], 0, 100),
        at: numbers[3],
      }
    }
  }
  return out
}
