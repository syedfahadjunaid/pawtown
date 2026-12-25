import type { Pet, SpeciesId } from '../types'
import { SCRIPTS, type RoleSpec, type Script } from '../data/chatScripts'
import { INTENT_PATTERNS, REPLIES, type Intent } from '../data/chatReplies'
import { SPECIES } from '../data/species'
import { clamp, pick, shuffle, type Rng } from './util'

export interface ChatLine {
  petId: string
  text: string
}

export interface Conversation {
  scriptId: string
  topic: string
  lines: ChatLine[]
}

/** Can this pet play this role? */
export function fits(pet: Pet, spec: RoleSpec): boolean {
  if (spec.species && !spec.species.includes(pet.species)) return false
  if (spec.vibe && !spec.vibe.includes(pet.vibe)) return false
  return true
}

/**
 * Give every role in the script to a different pet, or return null if the pets
 * in the room can't fill it. The pickiest roles are filled first.
 */
export function castScript(
  script: Script,
  pets: readonly Pet[],
  rng: Rng = Math.random,
): Record<string, Pet> | null {
  const roles = Object.keys(script.roles)
    .map((role) => ({ role, options: shuffle(pets.filter((p) => fits(p, script.roles[role])), rng) }))
    .sort((a, b) => a.options.length - b.options.length)

  const cast: Record<string, Pet> = {}
  const taken = new Set<string>()

  const assign = (index: number): boolean => {
    if (index === roles.length) return true
    const { role, options } = roles[index]
    for (const pet of options) {
      if (taken.has(pet.id)) continue
      taken.add(pet.id)
      cast[role] = pet
      if (assign(index + 1)) return true
      taken.delete(pet.id)
    }
    delete cast[role]
    return false
  }

  return assign(0) ? cast : null
}

/** Replace {A} with a name and {A.sound} with that pet's species noise. */
export function fillRoles(text: string, cast: Record<string, Pet>): string {
  return text.replace(/\{(\w+)(?:\.(\w+))?\}/g, (whole, role: string, prop?: string) => {
    const pet = cast[role]
    if (!pet) return whole
    return prop === 'sound' ? SPECIES[pet.species].sound : pet.name
  })
}

/** Scripts written for a particular species or personality come up more often. */
function scriptWeight(script: Script, roomSize: number): number {
  const specs = Object.values(script.roles)
  if (specs.length === 1 && roomSize > 1) return 0.4
  const picky = specs.filter((s) => s.species || s.vibe).length
  return 1 + picky * 2
}

export interface NextOptions {
  roomId?: string
  /** Ids of scripts played lately, so the same one doesn't come straight back. */
  recent?: readonly string[]
  rng?: Rng
  scripts?: readonly Script[]
}

/** Choose the next scripted conversation for the pets in the room. */
export function nextConversation(pets: readonly Pet[], options: NextOptions = {}): Conversation | null {
  const { roomId, recent = [], rng = Math.random, scripts = SCRIPTS } = options
  if (pets.length === 0) return null

  const playable: { script: Script; cast: Record<string, Pet>; weight: number }[] = []
  for (const script of scripts) {
    if (script.rooms && roomId && !script.rooms.includes(roomId)) continue
    const cast = castScript(script, pets, rng)
    if (cast) playable.push({ script, cast, weight: scriptWeight(script, pets.length) })
  }
  if (playable.length === 0) return null

  const fresh = playable.filter((p) => !recent.includes(p.script.id))
  const pool = fresh.length > 0 ? fresh : playable

  let roll = rng() * pool.reduce((sum, p) => sum + p.weight, 0)
  let chosen = pool[pool.length - 1]
  for (const option of pool) {
    roll -= option.weight
    if (roll < 0) {
      chosen = option
      break
    }
  }

  return {
    scriptId: chosen.script.id,
    topic: chosen.script.topic,
    lines: chosen.script.lines.map(([role, text]) => ({
      petId: chosen.cast[role].id,
      text: fillRoles(text, chosen.cast),
    })),
  }
}

/** Some species type faster than others. The turtle is in no hurry. */
const PACE: Partial<Record<SpeciesId, number>> = { turtle: 1.6, hamster: 0.75, budgie: 0.8, dog: 0.85 }

/** How long a pet shows "typing…" before a message appears, in milliseconds. */
export function typingDelay(text: string, pet?: Pet): number {
  const base = clamp(650 + text.length * 26, 900, 3000)
  return Math.round(base * ((pet && PACE[pet.species]) ?? 1))
}

/** Guess what a visitor's message is about from its keywords. */
export function detectIntent(text: string): Intent {
  for (const [intent, pattern] of INTENT_PATTERNS) {
    if (pattern.test(text)) return intent
  }
  return text.includes('?') ? 'question' : 'default'
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Pets in the room whose name appears in the message as a whole word. */
export function mentionedPets(text: string, pets: readonly Pet[]): Pet[] {
  return pets.filter((pet) => {
    const name = pet.name.trim()
    if (!name) return false
    return new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRegExp(name)}($|[^\\p{L}\\p{N}])`, 'iu').test(text)
  })
}

/**
 * Scripted replies to something a visitor typed. Pets mentioned by name answer
 * first; otherwise one to three pets in the room chime in.
 */
export function replyToUser(text: string, pets: readonly Pet[], rng: Rng = Math.random): ChatLine[] {
  if (pets.length === 0) return []
  const intent = detectIntent(text)
  const bank = REPLIES[intent]

  let responders = mentionedPets(text, pets).slice(0, 3)
  if (responders.length === 0) {
    const count = 1 + (rng() < 0.65 ? 1 : 0) + (rng() < 0.3 ? 1 : 0)
    const order = shuffle(pets, rng)
    const keen = order.filter((p) => (bank[p.species]?.length ?? 0) > 0)
    const rest = order.filter((p) => !keen.includes(p))
    responders = [...keen, ...rest].slice(0, count)
  }

  const used = new Set<string>()
  return responders.map((pet) => {
    const own = bank[pet.species] ?? []
    const preferred = own.length > 0 && rng() < 0.8 ? own : bank.any
    const unused = preferred.filter((line) => !used.has(line))
    const template = pick(unused.length > 0 ? unused : bank.any, rng)
    used.add(template)

    const others = pets.filter((p) => p.id !== pet.id)
    const other = others.length > 0 ? pick(others, rng).name : 'the cat next door'
    return {
      petId: pet.id,
      text: template
        .replaceAll('{me}', pet.name)
        .replaceAll('{sound}', SPECIES[pet.species].sound)
        .replaceAll('{other}', other),
    }
  })
}
