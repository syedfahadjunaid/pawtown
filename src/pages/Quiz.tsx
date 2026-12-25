import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { HeartBurst, SpeciesArt, Stage } from '../components/bits'
import { Icon } from '../components/Icon'
import { QUESTIONS, QUIZ_RESULTS } from '../data/quiz'
import { SPECIES } from '../data/species'
import { useTitle } from '../hooks'
import { scoreQuiz } from '../lib/quizScore'
import { cx } from '../lib/util'

const LETTERS = ['A', 'B', 'C', 'D']

export default function Quiz() {
  useTitle('Which pet suits you?')
  /** -1 is the welcome card, 0 to n-1 are questions, n is the result. */
  const [step, setStep] = useState(-1)
  const [choices, setChoices] = useState<number[]>([])

  // Each step is a new card, so start it from the top of the page.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step])

  const restart = () => {
    setChoices([])
    setStep(0)
  }

  if (step < 0) {
    return (
      <div className="page wrap narrow">
        <div className="card quiz__card tone-lilac">
          <div className="quiz__art" aria-hidden="true">
            <SpeciesArt species="rabbit" />
            <SpeciesArt species="dog" />
            <SpeciesArt species="budgie" />
          </div>
          <h1>Which pet suits you?</h1>
          <p className="lead">
            Seven quick questions about your home, your time and your snack preferences. We'll suggest the kind of pet
            that would fit your life.
          </p>
          <button type="button" className="btn btn--lilac" onClick={restart}>
            Start the quiz
            <Icon name="arrowRight" />
          </button>
          <p className="hint">Just for fun. Read the care guide before bringing any pet home.</p>
        </div>
      </div>
    )
  }

  if (step >= QUESTIONS.length) {
    const ranking = scoreQuiz(choices)
    const best = ranking[0].species
    const info = SPECIES[best]
    const result = QUIZ_RESULTS[best]
    const alsoGood = ranking.slice(1, 3).filter((r) => r.score > 0)
    return (
      <div className="page wrap narrow">
        <div className={cx('card quiz__card', `tone-${info.tone}`)}>
          <p className="eyebrow">Your match</p>
          <Stage species={best} className="result__stage">
            <SpeciesArt species={best} />
            <HeartBurst trigger={1} />
          </Stage>
          <h1>{result.headline}</h1>
          <p className="lead">{result.why}</p>
          <p className="result__remember">
            <strong>Worth knowing:</strong> {result.remember}
          </p>
          {alsoGood.length > 0 && (
            <p className="result__also">
              Also a good match:
              {alsoGood.map((r) => (
                <Link key={r.species} to={`/care/${r.species}`} className={cx('tag', `tone-${SPECIES[r.species].tone}`)}>
                  {SPECIES[r.species].plural}
                </Link>
              ))}
            </p>
          )}
          <div className="quiz__buttons">
            <Link to={`/care/${best}`} className="btn">
              <Icon name="book" />
              Read the {info.name.toLowerCase()} guide
            </Link>
            <Link to={`/pets?kind=${best}`} className="btn btn--ghost">
              Meet our {info.plural.toLowerCase()}
            </Link>
          </div>
          <button type="button" className="text-link quiz__again" onClick={restart}>
            Take the quiz again
          </button>
        </div>
      </div>
    )
  }

  const question = QUESTIONS[step]
  return (
    <div className="page wrap narrow">
      <div className="card quiz__card tone-lilac" key={question.id}>
        <ol className="progress" aria-label={`Question ${step + 1} of ${QUESTIONS.length}`}>
          {QUESTIONS.map((q, i) => (
            <li key={q.id} className={i < step ? 'done' : i === step ? 'now' : undefined} />
          ))}
        </ol>
        <p className="eyebrow">
          Question {step + 1} of {QUESTIONS.length}
        </p>
        <h1 className="quiz__prompt">{question.prompt}</h1>
        <div className="answers">
          {question.answers.map((answer, index) => (
            <button
              key={answer.label}
              type="button"
              className="answer"
              aria-pressed={choices[step] === index}
              onClick={() => {
                setChoices((list) => {
                  const next = [...list]
                  next[step] = index
                  return next
                })
                setStep(step + 1)
              }}
            >
              <span className="answer__key">{LETTERS[index]}</span>
              {answer.label}
            </button>
          ))}
        </div>
        {step > 0 && (
          <button type="button" className="text-link quiz__again" onClick={() => setStep(step - 1)}>
            <Icon name="arrowLeft" />
            Back
          </button>
        )}
      </div>
    </div>
  )
}
