export type SpeciesId =
  | 'cat'
  | 'dog'
  | 'rabbit'
  | 'hamster'
  | 'guineapig'
  | 'budgie'
  | 'goldfish'
  | 'turtle'

/** Personality archetype. It decides which chat scripts a pet can be cast in. */
export type Vibe = 'sassy' | 'goofy' | 'shy' | 'grumpy' | 'sweet' | 'dramatic' | 'chill' | 'chaotic'

/** Expression drawn on the avatar. */
export type Mood = 'happy' | 'excited' | 'sleepy' | 'hungry'

export type Tone = 'pink' | 'peach' | 'butter' | 'mint' | 'sky' | 'lilac'

export interface PetColors {
  /** Main coat colour. */
  fur: string
  /** Second colour: belly, ears, fins or shell, depending on the species. */
  fur2: string
  /** Small details: inner ears, collar, bow, cheeks. */
  accent: string
  /** Extra markings such as stripes, patches or scales. */
  spots?: boolean
}

/** Each stat runs from 1 to 5. */
export interface PetStats {
  cuddly: number
  energy: number
  mischief: number
  appetite: number
}

export interface Birthday {
  /** Day of the month, 1-31. */
  d: number
  /** Month, 1-12. */
  m: number
}

export interface Pet {
  id: string
  name: string
  species: SpeciesId
  breed: string
  ageYears: number
  birthday?: Birthday
  vibe: Vibe
  traits: string[]
  bio: string
  likes: string[]
  dislikes: string[]
  favFood: string
  favToy: string
  catchphrase: string
  bestFriendId?: string
  stats: PetStats
  colors: PetColors
  /** True for pets added by the visitor (stored in the browser). */
  custom?: boolean
}
