import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { SpeciesArt } from '../components/bits'
import { Icon } from '../components/Icon'
import { PetCard } from '../components/PetCard'
import { SPECIES, SPECIES_ORDER } from '../data/species'
import { useTitle } from '../hooks'
import { cx } from '../lib/util'
import { usePets } from '../state/PetsContext'
import type { SpeciesId } from '../types'

export default function Pets() {
  useTitle('Pets')
  const { pets, isFavourite } = usePets()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')

  // The chosen kind of pet lives in the address bar, so links like /pets?kind=cat work.
  const kindParam = params.get('kind') as SpeciesId | null
  const kind = kindParam && SPECIES_ORDER.includes(kindParam) ? kindParam : null
  const favsOnly = params.get('favs') === '1'

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value === null) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const needle = query.trim().toLowerCase()
  const shown = pets.filter(
    (pet) =>
      (!kind || pet.species === kind) &&
      (!favsOnly || isFavourite(pet.id)) &&
      (!needle ||
        pet.name.toLowerCase().includes(needle) ||
        pet.breed.toLowerCase().includes(needle) ||
        SPECIES[pet.species].name.toLowerCase().includes(needle)),
  )
  const filtered = Boolean(kind || favsOnly || needle)

  return (
    <div className="page wrap">
      <header className="page-head">
        <h1>Meet the pets</h1>
        <p className="lead">Everyone who lives in Pawtown. Tap a pet to read their profile, feed them and say hello.</p>
      </header>

      <div className="filters">
        <div className="chips" role="group" aria-label="Filter by kind of pet">
          <button type="button" className="chip" aria-pressed={!kind} onClick={() => update('kind', null)}>
            Everyone
          </button>
          {SPECIES_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              className={cx('chip', `tone-${SPECIES[id].tone}`)}
              aria-pressed={kind === id}
              onClick={() => update('kind', kind === id ? null : id)}
            >
              <SpeciesArt species={id} className="chip__art" />
              {SPECIES[id].plural}
            </button>
          ))}
        </div>
        <div className="filters__row">
          <label className="search">
            <span className="sr-only">Search pets by name or breed</span>
            <Icon name="search" />
            <input
              className="input"
              type="search"
              placeholder="Search by name or breed"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <button
            type="button"
            className="chip tone-pink"
            aria-pressed={favsOnly}
            onClick={() => update('favs', favsOnly ? null : '1')}
          >
            <Icon name={favsOnly ? 'heartFill' : 'heart'} />
            Favourites
          </button>
        </div>
      </div>

      <p className="result-count" role="status">
        {shown.length} {shown.length === 1 ? 'pet' : 'pets'}
        {filtered ? ' found' : ' in town'}
      </p>

      {shown.length > 0 ? (
        <ul className="pet-grid">
          {shown.map((pet) => (
            <li key={pet.id}>
              <PetCard pet={pet} />
            </li>
          ))}
          {!filtered && (
            <li>
              <Link to="/add" className="add-card">
                <span className="add-card__plus">
                  <Icon name="plus" />
                </span>
                <strong>Add your own pet</strong>
                <span className="hint">Give them a profile and let them join the chat.</span>
              </Link>
            </li>
          )}
        </ul>
      ) : (
        <div className="card pad empty tone-lilac">
          <SpeciesArt species={kind ?? 'rabbit'} className="empty__art" />
          <h2>{favsOnly && !needle && !kind ? 'No favourites yet' : 'Nobody here by that description'}</h2>
          <p className="lead">
            {favsOnly && !needle && !kind
              ? 'Tap the heart on any pet to keep them here.'
              : 'Try a different search, or clear the filters.'}
          </p>
          <button
            type="button"
            className="btn btn--lilac"
            onClick={() => {
              setQuery('')
              setParams({}, { replace: true })
            }}
          >
            Show everyone
          </button>
        </div>
      )}
    </div>
  )
}
