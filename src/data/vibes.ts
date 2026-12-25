import type { Vibe } from '../types'

export const VIBES: { id: Vibe; label: string; blurb: string }[] = [
  { id: 'sweet', label: 'Sweet', blurb: 'Loves everyone' },
  { id: 'goofy', label: 'Goofy', blurb: 'Pure sunshine, few thoughts' },
  { id: 'sassy', label: 'Sassy', blurb: 'Knows their worth' },
  { id: 'shy', label: 'Shy', blurb: 'Quiet and gentle' },
  { id: 'grumpy', label: 'Grumpy', blurb: 'Unimpressed by everything' },
  { id: 'dramatic', label: 'Dramatic', blurb: 'Every feeling at full volume' },
  { id: 'chill', label: 'Chill', blurb: 'Nothing is a problem' },
  { id: 'chaotic', label: 'Chaotic', blurb: 'A tiny tornado' },
]

export const VIBE_IDS: Vibe[] = VIBES.map((v) => v.id)

export function vibeLabel(id: Vibe): string {
  return VIBES.find((v) => v.id === id)?.label ?? id
}
