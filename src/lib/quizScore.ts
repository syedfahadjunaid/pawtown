import type { SpeciesId } from '../types'
import { QUESTIONS, type QuizQuestion } from '../data/quiz'
import { SPECIES_ORDER } from '../data/species'

export interface QuizScore {
  species: SpeciesId
  score: number
}

/**
 * Add up the points for the chosen answers (one answer index per question) and
 * return every species from best match to worst. Ties keep the usual species order.
 */
export function scoreQuiz(
  choices: readonly (number | null | undefined)[],
  questions: readonly QuizQuestion[] = QUESTIONS,
): QuizScore[] {
  const totals = new Map<SpeciesId, number>(SPECIES_ORDER.map((id) => [id, 0]))

  questions.forEach((question, index) => {
    const choice = choices[index]
    if (choice == null) return
    const answer = question.answers[choice]
    if (!answer) return
    for (const [species, points] of Object.entries(answer.points) as [SpeciesId, number][]) {
      totals.set(species, (totals.get(species) ?? 0) + points)
    }
  })

  return SPECIES_ORDER.map((species) => ({ species, score: totals.get(species) ?? 0 })).sort(
    (a, b) => b.score - a.score,
  )
}
