import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AvatarOf } from '../components/avatars/PetAvatar'
import { HeartBurst, Meter, PawRating, Portrait, Stage } from '../components/bits'
import { Icon, type IconName } from '../components/Icon'
import { FavButton } from '../components/PetCard'
import { SPECIES } from '../data/species'
import { vibeLabel } from '../data/vibes'
import { useNow, useTitle } from '../hooks'
import { moodFor, type CareAction } from '../lib/care'
import { reactionFor } from '../lib/careText'
import { cx, formatAge, formatBirthday, isBirthdayToday } from '../lib/util'
import { usePets } from '../state/PetsContext'
import type { Mood, Pet, Tone } from '../types'
import NotFound from './NotFound'

const ACTIONS: { id: CareAction; label: string; icon: IconName; tone: Tone }[] = [
  { id: 'feed', label: 'Feed', icon: 'bowl', tone: 'peach' },
  { id: 'pet', label: 'Pet', icon: 'heart', tone: 'pink' },
  { id: 'play', label: 'Play', icon: 'ball', tone: 'mint' },
  { id: 'nap', label: 'Nap', icon: 'nap', tone: 'lilac' },
]

const MOOD_LABEL: Record<Mood, string> = {
  happy: 'Feeling happy',
  excited: 'Over the moon',
  sleepy: 'Feeling sleepy',
  hungry: 'Feeling peckish',
}

const STATS: { key: keyof Pet['stats']; label: string }[] = [
  { key: 'cuddly', label: 'Cuddliness' },
  { key: 'energy', label: 'Energy' },
  { key: 'mischief', label: 'Mischief' },
  { key: 'appetite', label: 'Appetite' },
]

export default function PetProfile() {
  const { id } = useParams()
  const { byId } = usePets()
  const pet = byId(id)
  if (!pet) {
    return <NotFound title="We couldn't find that pet" message="They may have moved away, or the link is wrong." />
  }
  // The key gives each pet a fresh page, so one pet's reactions never show on another.
  return <ProfileView key={pet.id} pet={pet} />
}

function ProfileView({ pet }: { pet: Pet }) {
  useTitle(pet.name)
  const { byId, metersFor, act, deletePet } = usePets()
  const navigate = useNavigate()
  const now = useNow(20_000)

  const [reaction, setReaction] = useState<{ text: string; n: number } | null>(null)
  const [burst, setBurst] = useState(0)
  const [face, setFace] = useState<Mood | null>(null)
  const [confirming, setConfirming] = useState(false)
  const faceTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(faceTimer.current), [])

  const species = SPECIES[pet.species]
  const meters = metersFor(pet, now)
  const mood = face ?? moodFor(meters)
  const friend = byId(pet.bestFriendId)

  const care = (action: CareAction) => {
    const result = act(pet, action)
    setReaction({ text: reactionFor(pet, action, result), n: Date.now() })
    if (!result.ok) return
    if (action !== 'nap') setBurst((n) => n + 1)
    // Pull a face for a moment, then go back to however the pet really feels.
    setFace(action === 'nap' ? 'sleepy' : 'excited')
    window.clearTimeout(faceTimer.current)
    faceTimer.current = window.setTimeout(() => setFace(null), action === 'nap' ? 2600 : 1600)
  }

  const facts: { label: string; value: ReactNode }[] = [
    { label: 'Kind', value: species.name },
    { label: 'Breed', value: pet.breed || 'One of a kind' },
    { label: 'Age', value: formatAge(pet.ageYears) },
    ...(pet.birthday ? [{ label: 'Birthday', value: formatBirthday(pet.birthday) }] : []),
    { label: 'Personality', value: vibeLabel(pet.vibe) },
  ]

  return (
    <div className={cx('page wrap profile', `tone-${species.tone}`)}>
      <Link to="/pets" className="text-link back">
        <Icon name="arrowLeft" />
        All pets
      </Link>

      {isBirthdayToday(pet.birthday) && (
        <p className="birthday">
          <Icon name="cake" />
          It's {pet.name}'s birthday today! Extra treats all round.
        </p>
      )}

      <div className="profile__grid">
        <aside className="profile__side">
          <div className="card profile__hero">
            <Stage species={pet.species} className="profile__stage">
              <AvatarOf pet={pet} mood={mood} title={`${pet.name} the ${species.name.toLowerCase()}`} />
              <span className="mood-chip">{MOOD_LABEL[mood]}</span>
              <HeartBurst trigger={burst} />
            </Stage>
            <p className="speech speech--centre">“{pet.catchphrase || `${species.sound}!`}”</p>
            <div className="profile__name">
              <h1>{pet.name}</h1>
              <FavButton pet={pet} />
            </div>

            <section className="care" aria-label={`Look after ${pet.name}`}>
              <div className="care__actions">
                {ACTIONS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className={cx('care__btn', `tone-${a.tone}`)}
                    onClick={() => care(a.id)}
                  >
                    <Icon name={a.icon} />
                    {a.label}
                  </button>
                ))}
              </div>
              <p className="care__reaction" role="status">
                {reaction ? <span key={reaction.n}>{reaction.text}</span> : `How is ${pet.name} doing today?`}
              </p>
              <Meter label="Tummy" value={meters.tummy} tone="peach" />
              <Meter label="Happiness" value={meters.joy} tone="pink" />
              <Meter label="Energy" value={meters.energy} tone="lilac" />
            </section>
          </div>
        </aside>

        <div className="profile__main">
          <section className="card pad">
            <h2>About {pet.name}</h2>
            <p className="bio">{pet.bio || `${pet.name} has just moved to Pawtown and is still unpacking.`}</p>
            <dl className="facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              {friend && (
                <div>
                  <dt>Best friend</dt>
                  <dd>
                    <Link to={`/pets/${friend.id}`} className="friend">
                      <Portrait pet={friend} size="1.9rem" />
                      {friend.name}
                    </Link>
                  </dd>
                </div>
              )}
            </dl>
            {pet.traits.length > 0 && (
              <ul className="tags">
                {pet.traits.map((trait) => (
                  <li key={trait} className="tag">
                    {trait}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="card pad">
            <h2>Stats</h2>
            <ul className="stats">
              {STATS.map((stat) => (
                <li key={stat.key} className="stat">
                  <span>{stat.label}</span>
                  <PawRating value={pet.stats[stat.key]} label={stat.label} />
                </li>
              ))}
            </ul>
          </section>

          {(pet.likes.length > 0 || pet.dislikes.length > 0) && (
            <div className="two-up">
              {pet.likes.length > 0 && (
                <section className="card pad tone-mint">
                  <h2 className="h3">Loves</h2>
                  <ul className="ticks">
                    {pet.likes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}
              {pet.dislikes.length > 0 && (
                <section className="card pad tone-peach">
                  <h2 className="h3">Not a fan of</h2>
                  <ul className="ticks">
                    {pet.dislikes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {(pet.favFood || pet.favToy) && (
            <section className="card pad fav-things">
              {pet.favFood && (
                <div className="fav-thing tone-peach">
                  <span className="badge">
                    <Icon name="bowl" />
                  </span>
                  <div>
                    <h2 className="h3">Favourite food</h2>
                    <p>{pet.favFood}</p>
                  </div>
                </div>
              )}
              {pet.favToy && (
                <div className="fav-thing tone-mint">
                  <span className="badge">
                    <Icon name="ball" />
                  </span>
                  <div>
                    <h2 className="h3">Favourite toy</h2>
                    <p>{pet.favToy}</p>
                  </div>
                </div>
              )}
            </section>
          )}

          <section className="card pad">
            <h2>Caring for a {species.name.toLowerCase()}</h2>
            <ul className="ticks care-tips">
              {species.quickTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
            <Link to={`/care/${pet.species}`} className="text-link">
              Read the full {species.name.toLowerCase()} guide
              <Icon name="arrowRight" />
            </Link>
          </section>

          <div className="profile__actions">
            <Link to={`/chat?with=${pet.id}`} className="btn">
              <Icon name="chat" />
              Chat with {pet.name}
            </Link>
            {pet.custom && (
              <>
                <Link to={`/edit/${pet.id}`} className="btn btn--ghost">
                  <Icon name="edit" />
                  Edit
                </Link>
                <button type="button" className="btn btn--ghost" onClick={() => setConfirming(true)}>
                  <Icon name="trash" />
                  Remove
                </button>
              </>
            )}
          </div>

          {confirming && (
            <div className="confirm" role="alertdialog" aria-label={`Remove ${pet.name}?`}>
              <p>
                <strong>Remove {pet.name} from Pawtown?</strong> Their profile will be deleted from this browser.
              </p>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => {
                  deletePet(pet.id)
                  navigate('/pets')
                }}
              >
                Yes, remove
              </button>
              <button type="button" className="btn btn--sm btn--ghost" onClick={() => setConfirming(false)}>
                Keep {pet.name}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
