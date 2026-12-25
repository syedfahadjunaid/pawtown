import { Link } from 'react-router-dom'
import { ChatLog } from '../chat/ChatLog'
import { useChatPlayer } from '../chat/useChatPlayer'
import { AvatarOf } from '../components/avatars/PetAvatar'
import { SpeciesArt, Stage } from '../components/bits'
import { Icon } from '../components/Icon'
import { SCRIPTS } from '../data/chatScripts'
import { RESIDENTS } from '../data/pets'
import { ROOMS } from '../data/rooms'
import { ALL_FACTS, SPECIES, SPECIES_ORDER } from '../data/species'
import { useTitle } from '../hooks'
import { cx, dayIndex } from '../lib/util'
import { usePets } from '../state/PetsContext'
import type { Pet } from '../types'

/** The pets standing on the hill in the hero, back row first. */
const HERO_PETS = ['kiwi', 'peanut', 'biscuit', 'pudding', 'mochi']

export default function Home() {
  useTitle('')
  const { pets, byId } = usePets()
  const today = dayIndex()
  const petOfTheDay = RESIDENTS[today % RESIDENTS.length]
  // 7 shares no factor with the number of facts, so every fact gets its day.
  const fact = ALL_FACTS[(today * 7) % ALL_FACTS.length]
  const heroPets = HERO_PETS.map((id) => byId(id)).filter((p): p is Pet => Boolean(p))

  return (
    <div className="page">
      <section className="wrap hero">
        <div className="hero__text">
          <p className="eyebrow">Welcome to</p>
          <h1 className="hero__title">Pawtown</h1>
          <p className="lead">
            A cosy little town where every pet has a profile, strong opinions and a very busy group chat.
          </p>
          <div className="hero__cta">
            <Link to="/pets" className="btn">
              <Icon name="paw" />
              Meet the pets
            </Link>
            <Link to="/chat" className="btn btn--ghost">
              <Icon name="chat" />
              Peek at the chat
            </Link>
          </div>
          <ul className="tags hero__stats">
            <li className="tag tone-pink">{pets.length} residents</li>
            <li className="tag tone-mint">{SPECIES_ORDER.length} kinds of pet</li>
            <li className="tag tone-butter">{SCRIPTS.length} conversations</li>
          </ul>
        </div>

        <div className="hero__art">
          <div className="hero__hill" aria-hidden="true" />
          <span className="hero__spark hero__spark--1" aria-hidden="true">
            <Icon name="heartFill" />
          </span>
          <span className="hero__spark hero__spark--2" aria-hidden="true">
            <Icon name="sparkle" />
          </span>
          <span className="hero__spark hero__spark--3" aria-hidden="true">
            <Icon name="star" />
          </span>
          {heroPets.map((pet) => (
            <Link key={pet.id} to={`/pets/${pet.id}`} className={`hero__pet hero__pet--${pet.id}`} title={pet.name}>
              <AvatarOf pet={pet} title={`${pet.name} the ${SPECIES[pet.species].name.toLowerCase()}`} />
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap home-grid" aria-label="Today in Pawtown">
        <article className={cx('card potd', `tone-${SPECIES[petOfTheDay.species].tone}`)}>
          <p className="eyebrow">Pet of the day</p>
          <Stage species={petOfTheDay.species} className="potd__stage">
            <AvatarOf pet={petOfTheDay} mood="excited" />
          </Stage>
          <p className="speech speech--centre">“{petOfTheDay.catchphrase}”</p>
          <div className="potd__foot">
            <div>
              <h2>
                <Link to={`/pets/${petOfTheDay.id}`} className="stretched">
                  {petOfTheDay.name}
                </Link>
              </h2>
              <p className="hint">{petOfTheDay.breed}</p>
            </div>
            <span className="badge" aria-hidden="true">
              <Icon name="arrowRight" />
            </span>
          </div>
        </article>

        <ChatPeek />

        <article className="card pad fact tone-butter">
          <p className="eyebrow">Fact of the day</p>
          <SpeciesArt species={fact.species} className="fact__art" />
          <p className="fact__text">{fact.fact}</p>
          <Link to={`/care/${fact.species}`} className="text-link">
            More about {SPECIES[fact.species].plural.toLowerCase()}
            <Icon name="arrowRight" />
          </Link>
        </article>
      </section>

      <section className="wrap section">
        <h2>Who lives here?</h2>
        <ul className="species-grid">
          {SPECIES_ORDER.map((id) => {
            const info = SPECIES[id]
            const count = pets.filter((p) => p.species === id).length
            return (
              <li key={id}>
                <Link to={`/care/${id}`} className={cx('card species-tile', `tone-${info.tone}`)}>
                  <Stage species={id}>
                    <SpeciesArt species={id} />
                  </Stage>
                  <span className="species-tile__name">{info.plural}</span>
                  <span className="species-tile__meta">
                    {/* Keep just the "10–13 years" part so every tile stays on one line. */}
                    {count} in town · {info.lifespan.match(/^.*?years/)?.[0] ?? info.lifespan}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="wrap section banners">
        <article className="card banner tone-lilac">
          <div>
            <h2>Which pet suits you?</h2>
            <p>Seven quick questions about your home, your time and your snacks.</p>
            <Link to="/quiz" className="btn btn--lilac">
              <Icon name="sparkle" />
              Take the quiz
            </Link>
          </div>
          <SpeciesArt species="hamster" className="banner__art" />
        </article>
        <article className="card banner tone-mint">
          <div>
            <h2>Got a pet of your own?</h2>
            <p>Give them a profile and they'll join the town, and the group chat.</p>
            <Link to="/add" className="btn btn--mint">
              <Icon name="plus" />
              Add your pet
            </Link>
          </div>
          <SpeciesArt species="guineapig" className="banner__art" />
        </article>
      </section>
    </div>
  )
}

/** A small live window onto the Sofa room. */
function ChatPeek() {
  const { byId } = usePets()
  const room = ROOMS[0]
  const members = room.members.map((id) => byId(id)).filter((p): p is Pet => Boolean(p))
  const { messages, typingId } = useChatPlayer(members, room.id, 4)

  return (
    <article className={cx('card peek', `tone-${room.tone}`)}>
      <header className="peek__head">
        <p className="eyebrow">Overheard on {room.name.toLowerCase()}</p>
        <span className="live">
          <span className="live__dot" />
          Live
        </span>
      </header>
      <div className="peek__log" aria-hidden="true">
        <ChatLog messages={messages} typingId={typingId} byId={byId} />
      </div>
      <Link to="/chat" className="btn btn--sm btn--block">
        <Icon name="chat" />
        Join the chat
      </Link>
    </article>
  )
}
