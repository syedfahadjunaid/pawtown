import { useMemo, type CSSProperties, type ReactNode } from 'react'
import { SPECIES } from '../data/species'
import { cx } from '../lib/util'
import type { Pet, SpeciesId, Tone } from '../types'
import { AvatarOf, PetAvatar } from './avatars/PetAvatar'
import { Icon } from './Icon'

/** The pastel backdrop a pet stands on, coloured for its species. */
export function Stage({ species, className, children }: { species: SpeciesId; className?: string; children: ReactNode }) {
  return <div className={cx('stage', `tone-${SPECIES[species].tone}`, className)}>{children}</div>
}

/** A small round portrait of a pet, for chat bubbles and lists. */
export function Portrait({ pet, size }: { pet: Pet; size?: string }) {
  const style = size ? ({ '--size': size } as CSSProperties) : undefined
  return (
    <span className={cx('portrait', `tone-${SPECIES[pet.species].tone}`)} style={style}>
      <AvatarOf pet={pet} />
    </span>
  )
}

/** A species drawn in its default colours, used as an icon. */
export function SpeciesArt({ species, className }: { species: SpeciesId; className?: string }) {
  return <PetAvatar species={species} colors={SPECIES[species].colors} className={className} />
}

/** A score out of five, shown as paw prints. */
export function PawRating({ value, label }: { value: number; label: string }) {
  return (
    <span className="paws" role="img" aria-label={`${label}: ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} name="paw" className={n <= value ? 'paws__on' : 'paws__off'} />
      ))}
    </span>
  )
}

/** A labelled bar from 0 to 100. */
export function Meter({ label, value, tone }: { label: string; value: number; tone: Tone }) {
  const shown = Math.round(value)
  return (
    <div className={cx('meter', `tone-${tone}`)}>
      <div className="meter__top">
        <span>{label}</span>
        <span>{shown}%</span>
      </div>
      <div
        className="meter__track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={shown}
      >
        <div className="meter__fill" style={{ width: `${shown}%` }} />
      </div>
    </div>
  )
}

/** A puff of hearts. Change `trigger` to a new number to set it off again. */
export function HeartBurst({ trigger }: { trigger: number }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: 9 }, (_, id) => ({
        id,
        left: 10 + Math.random() * 80,
        delay: Math.random() * 0.35,
        size: 0.9 + Math.random() * 0.9,
        drift: Math.round((Math.random() - 0.5) * 70),
      })),
    // New random positions every time the burst is triggered.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [trigger],
  )
  if (trigger === 0) return null
  return (
    <div className="hearts" key={trigger} aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="hearts__one"
          style={
            { left: `${h.left}%`, animationDelay: `${h.delay}s`, fontSize: `${h.size}rem`, '--drift': `${h.drift}px` } as CSSProperties
          }
        >
          <Icon name="heartFill" />
        </span>
      ))}
    </div>
  )
}
