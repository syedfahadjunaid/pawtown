import { Link } from 'react-router-dom'
import { SPECIES } from '../data/species'
import { cx, formatAge } from '../lib/util'
import { usePets } from '../state/PetsContext'
import type { Pet } from '../types'
import { AvatarOf } from './avatars/PetAvatar'
import { Stage } from './bits'
import { Icon } from './Icon'

/** The heart button that adds a pet to the visitor's favourites. */
export function FavButton({ pet }: { pet: Pet }) {
  const { isFavourite, toggleFavourite } = usePets()
  const on = isFavourite(pet.id)
  return (
    <button
      type="button"
      className={cx('fav', on && 'fav--on')}
      aria-pressed={on}
      aria-label={on ? `Remove ${pet.name} from favourites` : `Add ${pet.name} to favourites`}
      onClick={() => toggleFavourite(pet.id)}
    >
      <Icon name={on ? 'heartFill' : 'heart'} />
    </button>
  )
}

/** A pet in the gallery. The whole card links to the pet's profile. */
export function PetCard({ pet }: { pet: Pet }) {
  const species = SPECIES[pet.species]
  return (
    <article className={cx('card pet-card', `tone-${species.tone}`)}>
      <Stage species={pet.species} className="pet-card__stage">
        <AvatarOf pet={pet} />
      </Stage>
      {pet.custom && <span className="ribbon">Yours</span>}
      <FavButton pet={pet} />
      <div className="pet-card__body">
        <h3 className="pet-card__name">
          <Link to={`/pets/${pet.id}`} className="stretched">
            {pet.name}
          </Link>
        </h3>
        <p className="pet-card__meta">
          {pet.breed || species.name} · {formatAge(pet.ageYears)}
        </p>
        {pet.traits.length > 0 && (
          <ul className="tags">
            {pet.traits.slice(0, 2).map((trait) => (
              <li key={trait} className="tag">
                {trait}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
