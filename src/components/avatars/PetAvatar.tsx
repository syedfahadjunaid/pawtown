import { useId } from 'react'
import type { Mood, Pet, PetColors, SpeciesId } from '../../types'
import { cx, hashString } from '../../lib/util'
import { ART, SHADOW_WIDTH } from './art'

interface PetAvatarProps {
  species: SpeciesId
  colors: PetColors
  mood?: Mood
  /** Any number; gives each pet its own blink and breathing rhythm. */
  seed?: number
  /** Read out by screen readers. Leave empty when the name is already next to it. */
  title?: string
  className?: string
}

/** A cartoon pet, drawn in SVG and gently animated. Sized by its container. */
export function PetAvatar({ species, colors, mood = 'happy', seed = 0, title, className }: PetAvatarProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const Art = ART[species]
  const delay = -((seed % 45) / 10)

  return (
    <svg
      className={cx('av', className)}
      viewBox="0 0 200 200"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <ellipse cx="100" cy="193" rx={SHADOW_WIDTH[species]} ry="5.5" fill="#4a3347" opacity="0.13" />
      <g
        className={cx('av-bob', species === 'goldfish' && 'av-bob--swim')}
        style={{ animationDelay: `${delay}s` }}
      >
        <Art c={colors} mood={mood} delay={delay} uid={uid} />
      </g>
    </svg>
  )
}

/** Shorthand for drawing a pet from its profile. */
export function AvatarOf({ pet, mood, title, className }: { pet: Pet; mood?: Mood; title?: string; className?: string }) {
  return (
    <PetAvatar
      species={pet.species}
      colors={pet.colors}
      mood={mood}
      seed={hashString(pet.id)}
      title={title}
      className={className}
    />
  )
}
