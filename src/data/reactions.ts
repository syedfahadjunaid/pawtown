import type { SpeciesId } from '../types'
import type { CareAction, Refusal } from '../lib/care'

type Bank = { any: string[] } & Partial<Record<SpeciesId, string[]>>

/** What happens on screen when you look after a pet. {name} is the pet's name. */
export const REACTIONS: Record<CareAction, Bank> = {
  feed: {
    any: ['{name} munches happily. Nom nom nom.', '{name} cleaned the bowl in record time.'],
    cat: ['{name} sniffs it, looks at you, then eats as if doing you a favour.', '{name} eats neatly, then washes one paw.'],
    dog: ['{name} inhaled it. Did {name} even chew?', '{name} licks the bowl across the whole kitchen.'],
    rabbit: ['{name} nibbles at top speed. The nose wiggles intensify.'],
    hamster: ['{name} stuffs every last bit into both cheeks for later.'],
    guineapig: ['WHEEK! {name} dives in face first.'],
    budgie: ['{name} eats three seeds and flings the rest on the floor.'],
    goldfish: ['{name} zooms to the surface. Gulp, gulp, gulp.'],
    turtle: ['{name} takes one slow, thoughtful bite.'],
  },
  pet: {
    any: ['{name} leans into your hand.', '{name} closes both eyes. Bliss.'],
    cat: ['{name} purrs like a tiny engine.', '{name} allows it. For now.'],
    dog: ["{name}'s tail is a blur. One back leg starts kicking."],
    rabbit: ['{name} melts into a puddle and tooth-purrs.'],
    hamster: ['{name} sits very still in your palm, whiskers twitching.'],
    guineapig: ['{name} rumbles a happy little purr.'],
    budgie: ['{name} fluffs up and tilts their head for scritches.'],
    goldfish: ['You wave at the glass. {name} wiggles back.'],
    turtle: ['{name} stretches out for a gentle chin rub.'],
  },
  play: {
    any: ['{name} had the best time!'],
    cat: ['{name} hunts the feather wand like a tiny tiger.'],
    dog: ['{name} fetched the ball eleven times and wants a twelfth.'],
    rabbit: ['{name} zooms round the room and finishes with a binky!'],
    hamster: ['{name} sprints through the tube maze. New record!'],
    guineapig: ['{name} popcorns through the tunnel. Boing!'],
    budgie: ['{name} rings the bell and does a victory lap.'],
    goldfish: ['{name} follows your finger along the glass, round and round.'],
    turtle: ['{name} chases a floating leaf… at a comfortable speed.'],
  },
  nap: {
    any: ['{name} curls up and is asleep in seconds. Zzz.'],
    cat: ['{name} becomes a perfect loaf and drifts off.'],
    dog: ['{name} flops down with a big sigh. The paws start twitching.'],
    rabbit: ['{name} flops over sideways. Totally relaxed.'],
    hamster: ['{name} burrows into the bedding. Only a nose is showing.'],
    guineapig: ['{name} naps in the hidey-house, eyes half open as always.'],
    budgie: ['{name} tucks one foot up and grinds their beak softly.'],
    goldfish: ['{name} hovers quietly by the plants. (Fish sleep with their eyes open!)'],
    turtle: ['{name} tucks in and snoozes on the basking rock.'],
  },
}

export const REFUSALS: Record<Refusal, string[]> = {
  full: ['{name} is completely full. Maybe later!', '{name} looks at the food, then at you. No room left.'],
  tired: ['{name} is too sleepy to play. A nap first?', '{name} yawns. Playtime will have to wait.'],
  wired: ['{name} is wide awake and has no plans to nap.', '{name} is far too excited to sleep right now.'],
}
