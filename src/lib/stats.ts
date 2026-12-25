import { allQuestions, chapters, conceptById, profExercises } from '../data'
import { isCorrect, type ProgressState } from '../store/progress'

export const TABS = ['comprendre', 'resume', 'formules', 'pratique', 'exercices', 'corrections'] as const
export type TabId = (typeof TABS)[number]

export function chapterStats(s: ProgressState, chapterId: string) {
  const qs = allQuestions.filter((r) => r.chapterId === chapterId)
  const attempted = qs.filter((r) => s.attempts[r.q.id]).length
  const correct = qs.filter((r) => isCorrect(s.attempts[r.q.id])).length
  const tabs = (s.tabsVisited[chapterId] ?? []).length
  const completed = s.chaptersCompleted.includes(chapterId)
  // progress: 20 % reading the 6 tabs, 80 % answering questions correctly
  const pct = completed ? 100 : Math.round((tabs / TABS.length) * 20 + (qs.length ? (correct / qs.length) * 80 : 0))
  return { total: qs.length, attempted, correct, tabs, completed, pct }
}

export function globalStats(s: ProgressState) {
  const total = allQuestions.length
  const attempts = Object.entries(s.attempts).filter(([id]) => allQuestions.some((r) => r.q.id === id))
  const attempted = attempts.length
  const correct = attempts.filter(([, a]) => isCorrect(a)).length
  const incorrect = attempted - correct
  const profDone = profExercises.filter((e) => e.questions.every((q) => s.attempts[q.id])).length
  const chapterPcts = chapters.map((c) => chapterStats(s, c.id).pct)
  const overall = Math.round(chapterPcts.reduce((a, b) => a + b, 0) / chapters.length)
  return { total, attempted, correct, incorrect, profDone, profTotal: profExercises.length, overall, completedChapters: s.chaptersCompleted.length }
}

export interface WeakConcept {
  id: string
  title: string
  chapterId: string
  wrong: number
  right: number
}

export function weakConcepts(s: ProgressState): WeakConcept[] {
  const map = new Map<string, WeakConcept>()
  for (const r of allQuestions) {
    const a = s.attempts[r.q.id]
    if (!a) continue
    const c = conceptById(r.q.concept)
    if (!c) continue
    const cur = map.get(c.id) ?? { id: c.id, title: c.title, chapterId: c.chapterId, wrong: 0, right: 0 }
    if (isCorrect(a)) cur.right++
    else cur.wrong++
    map.set(c.id, cur)
  }
  return [...map.values()].filter((w) => w.wrong > 0).sort((a, b) => b.wrong - b.right - (a.wrong - a.right))
}

export interface Recommendation {
  label: string
  detail: string
  link: string
}

export function recommendations(s: ProgressState): Recommendation[] {
  const recs: Recommendation[] = []
  for (const w of weakConcepts(s).slice(0, 2)) {
    recs.push({ label: `Retravailler : ${w.title}`, detail: `${w.wrong} réponse(s) fausse(s) sur ce concept`, link: `/chapitres/${w.chapterId}/comprendre#${w.id}` })
  }
  const DAY = 86_400_000
  for (const c of chapters) {
    const st = chapterStats(s, c.id)
    const last = s.revisions[c.id]
    if (st.attempted > 0 && (!last || Date.now() - last > 3 * DAY)) {
      recs.push({ label: `Révision rapide : ${c.short}`, detail: last ? 'Dernière révision il y a plus de 3 jours' : 'Jamais révisé dans le centre de révision', link: `/revision?chapitre=${c.id}` })
    }
  }
  const nextProf = profExercises.find((e) => e.questions.some((q) => !s.attempts[q.id]) && (s.tabsVisited[e.chapterId] ?? []).length > 0)
  if (nextProf) recs.push({ label: `Exercice du prof : ${nextProf.title}`, detail: nextProf.source, link: `/chapitres/${nextProf.chapterId}/exercices#${nextProf.id}` })
  if (Object.keys(s.calibration).length < 4) recs.push({ label: 'Calibrer ta SHARP EL-W506T', detail: '5 minutes pour que toutes les corrections affichent tes touches exactes', link: '/calculatrice' })
  return recs.slice(0, 5)
}

export const fmtDate = (t: number) => {
  const d = Date.now() - t
  if (d < 60_000) return 'à l’instant'
  if (d < 3_600_000) return `il y a ${Math.round(d / 60_000)} min`
  if (d < 86_400_000) return `il y a ${Math.round(d / 3_600_000)} h`
  return new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

/** Parse a French or English number: "1,633" / "1.633" / "−1,05" / "24 %" */
export function parseNum(raw: string): number | null {
  const t = raw.replace(/\s/g, '').replace('−', '-').replace('%', '').replace(',', '.')
  if (!/^-?\d*\.?\d+(e-?\d+)?$/i.test(t)) return null
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}
