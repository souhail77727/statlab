import { ch1 } from './ch1'
import { ch2 } from './ch2'
import { ch3 } from './ch3'
import { ch4 } from './ch4'
import { profExercises } from './prof'
import type { Chapter, Concept, Question } from './types'

export const chapters: Chapter[] = [ch1, ch2, ch3, ch4]
export { profExercises }

export const missingChapters = [
  { number: 5, title: 'Méthodes non paramétriques', note: 'Annoncé dans le programme (chapitre 1, diapo 2) mais aucun document fourni. Ajoute le PDF pour que StatLab le prenne en compte.' },
]

export const getChapter = (id: string) => chapters.find((c) => c.id === id)

export const allConcepts: (Concept & { chapterId: string })[] = chapters.flatMap((c) => c.concepts.map((k) => ({ ...k, chapterId: c.id })))
export const conceptById = (id: string) => allConcepts.find((c) => c.id === id)

/** Every gradable question in the app, with its origin. */
export interface QuestionRef {
  q: Question
  chapterId: string
  origin: 'practice' | 'prof'
  exerciseId: string
  exerciseTitle: string
  source: string
  authentic: boolean
}

export const allQuestions: QuestionRef[] = [
  ...chapters.flatMap((c) =>
    c.practice.questions.map((q) => ({ q, chapterId: c.id, origin: 'practice' as const, exerciseId: `practice-${c.id}`, exerciseTitle: c.practice.title, source: 'Exercice d’entraînement StatLab (généré)', authentic: false })),
  ),
  ...profExercises.flatMap((e) =>
    e.questions.map((q) => ({ q, chapterId: e.chapterId, origin: 'prof' as const, exerciseId: e.id, exerciseTitle: e.title, source: e.source, authentic: true })),
  ),
]

export const questionById = (id: string) => allQuestions.find((r) => r.q.id === id)
