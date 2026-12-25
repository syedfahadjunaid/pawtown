import { Link, useParams } from 'react-router-dom'
import { PawRating, Portrait, SpeciesArt, Stage } from '../components/bits'
import { Icon, type IconName } from '../components/Icon'
import { SPECIES, SPECIES_ORDER } from '../data/species'
import { useTitle } from '../hooks'
import { cx } from '../lib/util'
import { usePets } from '../state/PetsContext'
import type { SpeciesId, Tone } from '../types'

function GuideCard({
  title,
  icon,
  tone,
  items,
  warn,
}: {
  title: string
  icon: IconName
  tone: Tone
  items: string[]
  warn?: boolean
}) {
  return (
    <section className={cx('card pad guide-card', `tone-${tone}`, warn && 'guide-card--warn')}>
      <h3>
        <span className="badge">
          <Icon name={icon} />
        </span>
        {title}
      </h3>
      <ul className="ticks">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default function CareGuides() {
  const params = useParams()
  const id: SpeciesId = SPECIES_ORDER.includes(params.species as SpeciesId) ? (params.species as SpeciesId) : 'cat'
  const info = SPECIES[id]
  useTitle(`${info.name} care guide`)

  const { pets } = usePets()
  const neighbours = pets.filter((pet) => pet.species === id)

  return (
    <div className="page wrap">
      <header className="page-head">
        <h1>Care guides</h1>
        <p className="lead">
          What every kind of pet needs to be healthy and happy: food, home, play, health and how to read their mood.
        </p>
      </header>

      <nav className="species-tabs" aria-label="Choose a kind of pet">
        {SPECIES_ORDER.map((s) => (
          <Link
            key={s}
            to={`/care/${s}`}
            className={cx('species-tab', `tone-${SPECIES[s].tone}`, s === id && 'active')}
            aria-current={s === id ? 'page' : undefined}
          >
            <SpeciesArt species={s} className="species-tab__art" />
            {SPECIES[s].plural}
          </Link>
        ))}
      </nav>

      <article className={cx('guide', `tone-${info.tone}`)} key={id}>
        <header className="card guide__hero">
          <Stage species={id}>
            <SpeciesArt species={id} />
          </Stage>
          <div className="guide__intro">
            <h2>{info.plural}</h2>
            <p className="lead">{info.tagline}</p>
            <p>{info.overview}</p>
            <dl className="facts">
              <div>
                <dt>
                  <Icon name="clock" />
                  Lifespan
                </dt>
                <dd>{info.lifespan}</dd>
              </div>
              <div>
                <dt>
                  <Icon name="ruler" />
                  Size
                </dt>
                <dd>{info.size}</dd>
              </div>
              <div>
                <dt>
                  <Icon name="sun" />
                  Most active
                </dt>
                <dd>{info.active}</dd>
              </div>
            </dl>
            <ul className="commit" aria-label="How much they need from you">
              <li>
                Time <PawRating value={info.commitment.time} label="Time needed" />
              </li>
              <li>
                Cost <PawRating value={info.commitment.cost} label="Cost" />
              </li>
              <li>
                Space <PawRating value={info.commitment.space} label="Space needed" />
              </li>
            </ul>
            <p className="good-for">
              <strong>Good for:</strong> {info.goodFor}
            </p>
          </div>
        </header>

        <div className="guide__grid">
          <GuideCard title="Food" icon="bowl" tone="mint" items={info.diet} />
          <GuideCard title="Never feed" icon="warning" tone="peach" items={info.avoid} warn />
          <GuideCard title="Home" icon="home" tone="sky" items={info.home} />
          <GuideCard title="Grooming" icon="sparkle" tone="lilac" items={info.grooming} />
          <GuideCard title="Play and exercise" icon="ball" tone="butter" items={info.play} />
          <GuideCard title="Health watch" icon="pulse" tone="pink" items={info.health} />
        </div>

        <section className="card pad">
          <h3>Body language decoder</h3>
          <dl className="decoder">
            {info.bodyLanguage.map((row) => (
              <div key={row.sign}>
                <dt>{row.sign}</dt>
                <dd>{row.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="card pad tone-butter">
          <h3>Fun facts</h3>
          <ul className="fact-list">
            {info.funFacts.map((fact) => (
              <li key={fact}>
                <Icon name="star" />
                {fact}
              </li>
            ))}
          </ul>
        </section>

        <section className="card pad">
          <h3>{info.plural} who live in Pawtown</h3>
          {neighbours.length > 0 ? (
            <ul className="neighbours">
              {neighbours.map((pet) => (
                <li key={pet.id}>
                  <Link to={`/pets/${pet.id}`} className="neighbour">
                    <Portrait pet={pet} size="2.4rem" />
                    {pet.name}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              None yet. <Link to="/add">Add yours</Link> and they'll be the first.
            </p>
          )}
        </section>

        <p className="disclaimer">
          These guides are general information for curious pet lovers, not veterinary advice. Needs vary between
          breeds and individual animals. If a pet seems unwell, contact a vet.
        </p>
      </article>
    </div>
  )
}
