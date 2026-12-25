import { describe, expect, it } from 'vitest'
import { QUESTIONS, QUIZ_RESULTS } from '../data/quiz'
import { SPECIES_ORDER } from '../data/species'
import { scoreQuiz } from './quizScore'

describe('scoreQuiz', () => {
  it('ranks every species, best match first', () => {
    const ranking = scoreQuiz(QUESTIONS.map(() => 0))
    expect(ranking).toHaveLength(SPECIES_ORDER.length)
    for (let i = 1; i < ranking.length; i++) {
      expect(ranking[i - 1].score).toBeGreaterThanOrEqual(ranking[i].score)
    }
  })

  it('adds up the points of the chosen answers', () => {
    // First answer of question 1 gives dog 3, rabbit 1, cat 1.
    const ranking = scoreQuiz([0])
    expect(ranking[0]).toEqual({ species: 'dog', score: 3 })
    expect(ranking.find((r) => r.species === 'rabbit')?.score).toBe(1)
    expect(ranking.find((r) => r.species === 'turtle')?.score).toBe(0)
  })

  it('picks a dog for the outdoorsy answers and a turtle for the patient ones', () => {
    expect(scoreQuiz([0, 0, 0, 0, 2, 3, 2])[0].species).toBe('dog')
    expect(scoreQuiz([3, 3, 2, 3, 3, 1, 3])[0].species).toBe('turtle')
  })

  it('ignores skipped questions and impossible answers', () => {
    expect(scoreQuiz([null, undefined, 99]).every((r) => r.score === 0)).toBe(true)
    expect(scoreQuiz([])[0].species).toBe(SPECIES_ORDER[0])
  })

  it('lets every species win with some set of answers', () => {
    const winners = new Set<string>()
    const total = 4 ** QUESTIONS.length
    for (let code = 0; code < total; code++) {
      const choices = QUESTIONS.map((_, i) => Math.floor(code / 4 ** i) % 4)
      winners.add(scoreQuiz(choices)[0].species)
    }
    expect([...winners].sort()).toEqual([...SPECIES_ORDER].sort())
  })

  it('has four answers per question and a result for every species', () => {
    for (const q of QUESTIONS) expect(q.answers).toHaveLength(4)
    for (const id of SPECIES_ORDER) expect(QUIZ_RESULTS[id].headline).toBeTruthy()
  })
})
