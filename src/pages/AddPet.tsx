import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PetAvatar } from '../components/avatars/PetAvatar'
import { SpeciesArt, Stage } from '../components/bits'
import { Icon } from '../components/Icon'
import { SPECIES, SPECIES_ORDER } from '../data/species'
import { VIBES } from '../data/vibes'
import { useTitle } from '../hooks'
import { CUSTOM_ID_PREFIX, parsePet } from '../lib/parse'
import { cx, formatAge, MONTHS } from '../lib/util'
import { usePets } from '../state/PetsContext'
import type { Mood, Pet, PetColors, PetStats, SpeciesId, Vibe } from '../types'
import NotFound from './NotFound'

/** A colour and the name a screen reader says for it. */
type Swatch = [colour: string, name: string]

const COAT_SWATCHES: Swatch[] = [
  ['#fbf6ef', 'snow'],
  ['#f3e3d3', 'cream'],
  ['#f3c57c', 'gold'],
  ['#f7ab62', 'ginger'],
  ['#c98a5e', 'caramel'],
  ['#8b6b5a', 'chocolate'],
  ['#b7c0d4', 'silver'],
  ['#5d5470', 'midnight'],
  ['#a9d58a', 'leaf green'],
  ['#9ad6e8', 'sky blue'],
  ['#ffb3c7', 'pink'],
  ['#d3c4ff', 'lilac'],
]
const ACCENT_SWATCHES: Swatch[] = [
  ['#ff9eb8', 'pink'],
  ['#ff8f7a', 'coral'],
  ['#e86a6a', 'red'],
  ['#ffd866', 'yellow'],
  ['#8fd9b6', 'mint'],
  ['#6fc3df', 'aqua'],
  ['#8fb8ff', 'blue'],
  ['#c9b6ff', 'lilac'],
]

/** True when a pet was given its own colours, rather than the usual ones for its species. */
function hasOwnColours(pet: Pet): boolean {
  const usual = SPECIES[pet.species].colors
  return pet.colors.fur !== usual.fur || pet.colors.fur2 !== usual.fur2 || pet.colors.accent !== usual.accent
}

const TRAIT_OPTIONS = [
  'Cuddly',
  'Playful',
  'Sleepy',
  'Curious',
  'Brave',
  'Foodie',
  'Chatty',
  'Gentle',
  'Mischievous',
  'Loyal',
  'Independent',
  'Clever',
]
const MAX_TRAITS = 3

const STAT_LABELS: { key: keyof PetStats; label: string }[] = [
  { key: 'cuddly', label: 'Cuddliness' },
  { key: 'energy', label: 'Energy' },
  { key: 'mischief', label: 'Mischief' },
  { key: 'appetite', label: 'Appetite' },
]

const MOODS: { id: Mood; label: string }[] = [
  { id: 'happy', label: 'Happy' },
  { id: 'excited', label: 'Excited' },
  { id: 'sleepy', label: 'Sleepy' },
  { id: 'hungry', label: 'Hungry' },
]

/** What the form holds while it is being filled in. Text boxes keep text, even for numbers. */
interface Draft {
  name: string
  species: SpeciesId
  breed: string
  age: string
  ageUnit: 'years' | 'months'
  birthDay: string
  birthMonth: string
  vibe: Vibe
  traits: string[]
  stats: PetStats
  colors: PetColors
  favFood: string
  favToy: string
  likes: string
  dislikes: string
  catchphrase: string
  bestFriendId: string
  bio: string
}

function blankDraft(): Draft {
  return {
    name: '',
    species: 'cat',
    breed: '',
    age: '2',
    ageUnit: 'years',
    birthDay: '',
    birthMonth: '',
    vibe: 'sweet',
    traits: [],
    stats: { cuddly: 3, energy: 3, mischief: 3, appetite: 3 },
    colors: { ...SPECIES.cat.colors },
    favFood: '',
    favToy: '',
    likes: '',
    dislikes: '',
    catchphrase: '',
    bestFriendId: '',
    bio: '',
  }
}

function draftFrom(pet: Pet): Draft {
  const inMonths = pet.ageYears < 1
  return {
    name: pet.name,
    species: pet.species,
    breed: pet.breed,
    age: String(inMonths ? Math.round(pet.ageYears * 12) : Math.round(pet.ageYears * 10) / 10),
    ageUnit: inMonths ? 'months' : 'years',
    birthDay: pet.birthday ? String(pet.birthday.d) : '',
    birthMonth: pet.birthday ? String(pet.birthday.m) : '',
    vibe: pet.vibe,
    traits: pet.traits,
    stats: { ...pet.stats },
    colors: { ...pet.colors },
    favFood: pet.favFood,
    favToy: pet.favToy,
    likes: pet.likes.join(', '),
    dislikes: pet.dislikes.join(', '),
    catchphrase: pet.catchphrase,
    bestFriendId: pet.bestFriendId ?? '',
    bio: pet.bio,
  }
}

const splitList = (text: string) =>
  text
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

function ageInYears(draft: Draft): number {
  const n = Number(draft.age)
  if (!Number.isFinite(n) || n < 0) return 1
  return draft.ageUnit === 'months' ? n / 12 : n
}

export default function AddPet() {
  const { id } = useParams()
  const { byId } = usePets()
  const editing = id ? byId(id) : undefined
  if (id && !editing?.custom) {
    return <NotFound title="That pet can't be edited" message="Only pets you added yourself can be changed." />
  }
  return <PetForm key={editing?.id ?? 'new'} editing={editing} />
}

function PetForm({ editing }: { editing?: Pet }) {
  useTitle(editing ? `Edit ${editing.name}` : 'Add your pet')
  const { pets, savePet } = usePets()
  const navigate = useNavigate()

  const [draft, setDraft] = useState<Draft>(() => (editing ? draftFrom(editing) : blankDraft()))
  const [coloursChosen, setColoursChosen] = useState(() => (editing ? hasOwnColours(editing) : false))
  const [previewMood, setPreviewMood] = useState<Mood>('happy')
  const [error, setError] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((d) => ({ ...d, [key]: value }))
  const setColour = (key: 'fur' | 'fur2' | 'accent', value: string) => {
    setColoursChosen(true)
    setDraft((d) => ({ ...d, colors: { ...d.colors, [key]: value } }))
  }

  const chooseSpecies = (species: SpeciesId) =>
    setDraft((d) => ({
      ...d,
      species,
      // Until the visitor picks colours themselves, follow the usual look of the species.
      colors: coloursChosen ? d.colors : { ...SPECIES[species].colors },
    }))

  const toggleTrait = (trait: string) =>
    setDraft((d) => ({
      ...d,
      traits: d.traits.includes(trait)
        ? d.traits.filter((t) => t !== trait)
        : d.traits.length < MAX_TRAITS
          ? [...d.traits, trait]
          : d.traits,
    }))

  const info = SPECIES[draft.species]
  const name = draft.name.trim()
  const friends = pets.filter((p) => p.id !== editing?.id)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!name) {
      setError('Your pet needs a name first.')
      nameRef.current?.focus()
      return
    }
    const petId = editing?.id ?? `${CUSTOM_ID_PREFIX}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
    const day = Number(draft.birthDay)
    const month = Number(draft.birthMonth)
    // parsePet is the same checker used when loading saved pets, so the two can't disagree.
    const pet = parsePet({
      id: petId,
      name,
      species: draft.species,
      breed: draft.breed,
      ageYears: ageInYears(draft),
      birthday: day && month ? { d: day, m: month } : undefined,
      vibe: draft.vibe,
      traits: draft.traits,
      bio: draft.bio,
      likes: splitList(draft.likes),
      dislikes: splitList(draft.dislikes),
      favFood: draft.favFood,
      favToy: draft.favToy,
      catchphrase: draft.catchphrase,
      bestFriendId: draft.bestFriendId,
      stats: draft.stats,
      colors: draft.colors,
    })
    if (!pet) {
      setError("Something about this pet didn't look right. Check the name and try again.")
      return
    }
    savePet(pet)
    navigate(`/pets/${pet.id}`)
  }

  return (
    <div className="page wrap">
      <header className="page-head">
        <h1>{editing ? `Edit ${editing.name}` : 'Add your pet'}</h1>
        <p className="lead">
          {editing
            ? `Change anything you like about ${editing.name}. Everything is saved in this browser only.`
            : "Give your pet a profile and they'll move into Pawtown, appear in the gallery and join the group chat. Everything is saved in this browser only."}
        </p>
      </header>

      <form className="add" onSubmit={submit} noValidate>
        <div className="add__form">
          <section className="card pad tone-pink" aria-labelledby="add-basics">
            <h2 id="add-basics">The basics</h2>
            <div className="form-grid">
              <label className="field span-2">
                <span className="field__label">Name</span>
                <input
                  ref={nameRef}
                  className="input"
                  value={draft.name}
                  onChange={(e) => {
                    set('name', e.target.value)
                    setError('')
                  }}
                  maxLength={24}
                  placeholder="Noodle"
                  required
                  aria-invalid={error && !name ? true : undefined}
                  aria-describedby={error ? 'add-error' : undefined}
                  autoComplete="off"
                />
              </label>

              <div className="field span-2" role="radiogroup" aria-labelledby="add-kind">
                <span className="field__label" id="add-kind">
                  Kind of pet
                </span>
                <div className="picks picks--species">
                  {SPECIES_ORDER.map((s) => (
                    <label key={s} className={cx('pick', `tone-${SPECIES[s].tone}`)}>
                      <input
                        type="radio"
                        name="species"
                        value={s}
                        checked={draft.species === s}
                        onChange={() => chooseSpecies(s)}
                      />
                      <span className="pick__box">
                        <SpeciesArt species={s} className="pick__art" />
                        {SPECIES[s].name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <label className="field">
                <span className="field__label">
                  Breed <small>(optional)</small>
                </span>
                <input
                  className="input"
                  value={draft.breed}
                  onChange={(e) => set('breed', e.target.value)}
                  maxLength={40}
                  placeholder="Mixed and marvellous"
                  autoComplete="off"
                />
              </label>

              <div className="field">
                <span className="field__label" id="add-age">
                  Age
                </span>
                <div className="inline">
                  <input
                    className="input"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={150}
                    step="any"
                    value={draft.age}
                    onChange={(e) => set('age', e.target.value)}
                    aria-labelledby="add-age"
                  />
                  <select
                    className="select"
                    value={draft.ageUnit}
                    onChange={(e) => set('ageUnit', e.target.value as Draft['ageUnit'])}
                    aria-label="Age unit"
                  >
                    <option value="years">years</option>
                    <option value="months">months</option>
                  </select>
                </div>
              </div>

              <div className="field span-2">
                <span className="field__label" id="add-birthday">
                  Birthday <small>(optional)</small>
                </span>
                <div className="inline">
                  <select
                    className="select"
                    value={draft.birthDay}
                    onChange={(e) => set('birthDay', e.target.value)}
                    aria-label="Birthday day"
                  >
                    <option value="">Day</option>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <select
                    className="select"
                    value={draft.birthMonth}
                    onChange={(e) => set('birthMonth', e.target.value)}
                    aria-label="Birthday month"
                  >
                    <option value="">Month</option>
                    {MONTHS.map((m, i) => (
                      <option key={m} value={i + 1}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </section>

          <section className="card pad tone-butter" aria-labelledby="add-looks">
            <h2 id="add-looks">Looks</h2>
            <div className="stack">
              <ColourRow
                label="Main colour"
                value={draft.colors.fur}
                swatches={COAT_SWATCHES}
                onChange={(c) => setColour('fur', c)}
              />
              <ColourRow
                label="Second colour"
                value={draft.colors.fur2}
                swatches={COAT_SWATCHES}
                onChange={(c) => setColour('fur2', c)}
              />
              <ColourRow
                label="Details"
                value={draft.colors.accent}
                swatches={ACCENT_SWATCHES}
                onChange={(c) => setColour('accent', c)}
              />
              <label className="check">
                <input
                  type="checkbox"
                  checked={Boolean(draft.colors.spots)}
                  onChange={(e) => {
                    setColoursChosen(true)
                    setDraft((d) => ({ ...d, colors: { ...d.colors, spots: e.target.checked } }))
                  }}
                />
                Add markings (stripes, patches or scales)
              </label>
            </div>
          </section>

          <section className="card pad tone-lilac" aria-labelledby="add-personality">
            <h2 id="add-personality">Personality</h2>
            <div className="stack">
              <div className="field" role="radiogroup" aria-labelledby="add-vibe">
                <span className="field__label" id="add-vibe">
                  Overall vibe <small>(decides how they talk in the chat)</small>
                </span>
                <div className="picks picks--vibe">
                  {VIBES.map((v) => (
                    <label key={v.id} className="pick">
                      <input
                        type="radio"
                        name="vibe"
                        value={v.id}
                        checked={draft.vibe === v.id}
                        onChange={() => set('vibe', v.id)}
                      />
                      <span className="pick__box">
                        {v.label}
                        <small>{v.blurb}</small>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="field" role="group" aria-labelledby="add-traits">
                <span className="field__label" id="add-traits">
                  Traits <small>(pick up to {MAX_TRAITS})</small>
                </span>
                <div className="chips">
                  {TRAIT_OPTIONS.map((trait) => {
                    const on = draft.traits.includes(trait)
                    return (
                      <button
                        key={trait}
                        type="button"
                        className="chip"
                        aria-pressed={on}
                        disabled={!on && draft.traits.length >= MAX_TRAITS}
                        onClick={() => toggleTrait(trait)}
                      >
                        {trait}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="sliders">
                {STAT_LABELS.map(({ key, label }) => (
                  <label key={key} className="slider">
                    <span className="slider__top">
                      <span>{label}</span>
                      <span>{draft.stats[key]} / 5</span>
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={draft.stats[key]}
                      onChange={(e) => set('stats', { ...draft.stats, [key]: Number(e.target.value) })}
                    />
                  </label>
                ))}
              </div>
            </div>
          </section>

          <section className="card pad tone-mint" aria-labelledby="add-favourites">
            <h2 id="add-favourites">Favourite things</h2>
            <div className="form-grid">
              <label className="field">
                <span className="field__label">Favourite food</span>
                <input
                  className="input"
                  value={draft.favFood}
                  onChange={(e) => set('favFood', e.target.value)}
                  maxLength={80}
                  placeholder="Anything that falls on the floor"
                />
              </label>
              <label className="field">
                <span className="field__label">Favourite toy</span>
                <input
                  className="input"
                  value={draft.favToy}
                  onChange={(e) => set('favToy', e.target.value)}
                  maxLength={80}
                  placeholder="One specific sock"
                />
              </label>
              <label className="field">
                <span className="field__label">
                  Loves <small>(separate with commas)</small>
                </span>
                <input
                  className="input"
                  value={draft.likes}
                  onChange={(e) => set('likes', e.target.value)}
                  placeholder="Sunbeams, belly rubs, cheese"
                />
              </label>
              <label className="field">
                <span className="field__label">
                  Not a fan of <small>(separate with commas)</small>
                </span>
                <input
                  className="input"
                  value={draft.dislikes}
                  onChange={(e) => set('dislikes', e.target.value)}
                  placeholder="Baths, the hoover"
                />
              </label>
              <label className="field">
                <span className="field__label">Catchphrase</span>
                <input
                  className="input"
                  value={draft.catchphrase}
                  onChange={(e) => set('catchphrase', e.target.value)}
                  maxLength={80}
                  placeholder="Is it dinner time?"
                />
              </label>
              <label className="field">
                <span className="field__label">
                  Best friend <small>(optional)</small>
                </span>
                <select
                  className="select"
                  value={draft.bestFriendId}
                  onChange={(e) => set('bestFriendId', e.target.value)}
                >
                  <option value="">Still looking</option>
                  {friends.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} the {SPECIES[p.species].name.toLowerCase()}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field span-2">
                <span className="field__label">
                  About them <small>(a few sentences, in their voice if you like)</small>
                </span>
                <textarea
                  className="textarea"
                  value={draft.bio}
                  onChange={(e) => set('bio', e.target.value)}
                  maxLength={600}
                  placeholder="I'm the boss of this house and I have never done anything wrong."
                />
              </label>
            </div>
          </section>

          <div className="add__submit">
            {error && (
              <p className="error" id="add-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn">
              <Icon name="check" />
              {editing ? 'Save changes' : `Welcome ${name || 'your pet'} to Pawtown`}
            </button>
            <Link to={editing ? `/pets/${editing.id}` : '/pets'} className="btn btn--ghost">
              Cancel
            </Link>
          </div>
        </div>

        <aside className="add__preview" aria-label="Preview">
          <div className={cx('card preview', `tone-${info.tone}`)}>
            <Stage species={draft.species}>
              <PetAvatar species={draft.species} colors={draft.colors} mood={previewMood} seed={7} />
            </Stage>
            <div className="preview__body">
              <h2>{name || 'Your pet'}</h2>
              <p className="hint">
                {draft.breed.trim() || info.name} · {formatAge(ageInYears(draft))}
              </p>
              {draft.traits.length > 0 && (
                <ul className="tags">
                  {draft.traits.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="preview__moods" role="group" aria-label="Preview a mood">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className="chip"
                  aria-pressed={previewMood === m.id}
                  onClick={() => setPreviewMood(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </form>
    </div>
  )
}

function ColourRow({
  label,
  value,
  swatches,
  onChange,
}: {
  label: string
  value: string
  swatches: Swatch[]
  onChange: (colour: string) => void
}) {
  const current = value.toLowerCase()
  return (
    <div className="colour-row" role="group" aria-label={label}>
      <span className="field__label">{label}</span>
      <div className="swatches">
        {swatches.map(([colour, name]) => (
          <button
            key={colour}
            type="button"
            className="swatch"
            style={{ background: colour }}
            aria-pressed={current === colour}
            aria-label={`${label}: ${name}`}
            title={name}
            onClick={() => onChange(colour)}
          />
        ))}
        <label className="swatch swatch--custom" title="Pick any colour">
          <span className="sr-only">{label}: pick any colour</span>
          <input type="color" value={current} onChange={(e) => onChange(e.target.value)} />
        </label>
      </div>
    </div>
  )
}
