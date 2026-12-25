import type { Pet } from '../types'
import { REACTIONS, REFUSALS } from '../data/reactions'
import type { ActionResult, CareAction } from './care'
import { pick, type Rng } from './util'

/** The little line of text shown after you feed, pet, play with or tuck in a pet. */
export function reactionFor(pet: Pet, action: CareAction, result: ActionResult, rng: Rng = Math.random): string {
  let lines: string[]
  if (!result.ok && result.refusal) {
    lines = REFUSALS[result.refusal]
  } else {
    const bank = REACTIONS[action]
    lines = bank[pet.species] ?? bank.any
  }
  return pick(lines, rng).replaceAll('{name}', pet.name)
}
