import type { Tone } from '../types'

export interface Room {
  id: string
  name: string
  blurb: string
  tone: Tone
  /** Pets who hang out here by default. */
  members: string[]
}

export const ROOMS: Room[] = [
  {
    id: 'sofa',
    name: 'The Sofa',
    blurb: 'Prime napping territory. Ownership is disputed daily.',
    tone: 'pink',
    members: ['mochi', 'biscuit', 'pepper', 'pudding'],
  },
  {
    id: 'garden',
    name: 'The Garden',
    blurb: 'Sunshine, dandelions and one very suspicious leaf.',
    tone: 'mint',
    members: ['dumpling', 'biscuit', 'pudding', 'waffles', 'pickle'],
  },
  {
    id: 'kitchen',
    name: 'Kitchen at 3am',
    blurb: 'Where the night shift meets. Snacks may be involved.',
    tone: 'lilac',
    members: ['miso', 'peanut', 'luna', 'mochi'],
  },
  {
    id: 'window',
    name: 'Window Sill & Tank',
    blurb: 'Front-row seats for bird news and tank TV.',
    tone: 'sky',
    members: ['kiwi', 'bubbles', 'pickle', 'luna'],
  },
]

export const MIN_ROOM_SIZE = 2
export const MAX_ROOM_SIZE = 6
