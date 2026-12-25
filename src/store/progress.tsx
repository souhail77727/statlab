import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type AttemptStatus = 'correct' | 'incorrect' | 'self-correct' | 'self-incorrect'

export interface Attempt {
  status: AttemptStatus
  answer: string
  tries: number
  at: number
  correctionViewed?: boolean
}

export interface Activity {
  at: number
  label: string
  link: string
  kind: 'exercise' | 'lesson' | 'revision' | 'exam' | 'chapter'
}

export interface ExamResult {
  at: number
  score: number
  total: number
  chapters: string[]
  authenticOnly: boolean
}

export interface ProgressState {
  version: 1
  attempts: Record<string, Attempt>
  correctionsViewed: Record<string, number>
  tabsVisited: Record<string, string[]>
  chaptersCompleted: string[]
  currentChapter: string
  activity: Activity[]
  revisions: Record<string, number>
  calibration: Record<string, string>
  exams: ExamResult[]
  flashcardsKnown: Record<string, boolean>
}

const KEY = 'statlab.progress.v1'

const initial: ProgressState = {
  version: 1,
  attempts: {},
  correctionsViewed: {},
  tabsVisited: {},
  chaptersCompleted: [],
  currentChapter: 'ch1',
  activity: [],
  revisions: {},
  calibration: {},
  exams: [],
  flashcardsKnown: {},
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return initial
    return { ...initial, ...JSON.parse(raw) }
  } catch {
    return initial
  }
}

interface Ctx {
  state: ProgressState
  recordAttempt: (qid: string, status: AttemptStatus, answer: string, label: string, link: string) => void
  viewCorrection: (qid: string) => void
  visitTab: (chapterId: string, tab: string) => void
  setChapterCompleted: (chapterId: string, done: boolean) => void
  logActivity: (a: Omit<Activity, 'at'>) => void
  markRevision: (chapterId: string) => void
  setCalibration: (varId: string, keys: string) => void
  addExam: (r: ExamResult) => void
  setFlashcard: (id: string, known: boolean) => void
  resetAll: () => void
}

const ProgressContext = createContext<Ctx | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  const pushActivity = (s: ProgressState, a: Omit<Activity, 'at'>): Activity[] => {
    const now = Date.now()
    const last = s.activity[0]
    if (last && last.label === a.label && now - last.at < 60_000) return s.activity
    return [{ ...a, at: now }, ...s.activity].slice(0, 60)
  }

  const recordAttempt = useCallback<Ctx['recordAttempt']>((qid, status, answer, label, link) => {
    setState((s) => {
      const prev = s.attempts[qid]
      return {
        ...s,
        attempts: { ...s.attempts, [qid]: { status, answer, tries: (prev?.tries ?? 0) + 1, at: Date.now(), correctionViewed: prev?.correctionViewed } },
        activity: pushActivity(s, { label, link, kind: 'exercise' }),
      }
    })
  }, [])

  const viewCorrection = useCallback((qid: string) => {
    setState((s) => (s.correctionsViewed[qid] ? s : { ...s, correctionsViewed: { ...s.correctionsViewed, [qid]: Date.now() } }))
  }, [])

  const visitTab = useCallback((chapterId: string, tab: string) => {
    setState((s) => {
      const visited = s.tabsVisited[chapterId] ?? []
      if (visited.includes(tab) && s.currentChapter === chapterId) return s
      return {
        ...s,
        currentChapter: chapterId,
        tabsVisited: { ...s.tabsVisited, [chapterId]: visited.includes(tab) ? visited : [...visited, tab] },
      }
    })
  }, [])

  const setChapterCompleted = useCallback((chapterId: string, done: boolean) => {
    setState((s) => ({
      ...s,
      chaptersCompleted: done ? [...new Set([...s.chaptersCompleted, chapterId])] : s.chaptersCompleted.filter((c) => c !== chapterId),
      activity: done ? pushActivity(s, { label: `Chapitre terminé : ${chapterId.replace('ch', 'Chapitre ')}`, link: `/chapitres/${chapterId}`, kind: 'chapter' }) : s.activity,
    }))
  }, [])

  const logActivity = useCallback((a: Omit<Activity, 'at'>) => setState((s) => ({ ...s, activity: pushActivity(s, a) })), [])

  const markRevision = useCallback((chapterId: string) => setState((s) => ({ ...s, revisions: { ...s.revisions, [chapterId]: Date.now() } })), [])

  const setCalibration = useCallback((varId: string, keys: string) => setState((s) => ({ ...s, calibration: { ...s.calibration, [varId]: keys } })), [])

  const addExam = useCallback((r: ExamResult) => setState((s) => ({ ...s, exams: [r, ...s.exams].slice(0, 30), activity: pushActivity(s, { label: `Examen blanc : ${r.score}/${r.total}`, link: '/examen', kind: 'exam' }) })), [])

  const setFlashcard = useCallback((id: string, known: boolean) => setState((s) => ({ ...s, flashcardsKnown: { ...s.flashcardsKnown, [id]: known } })), [])

  const resetAll = useCallback(() => setState({ ...initial, calibration: state.calibration }), [state.calibration])

  const value = useMemo(
    () => ({ state, recordAttempt, viewCorrection, visitTab, setChapterCompleted, logActivity, markRevision, setCalibration, addExam, setFlashcard, resetAll }),
    [state, recordAttempt, viewCorrection, visitTab, setChapterCompleted, logActivity, markRevision, setCalibration, addExam, setFlashcard, resetAll],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}

export const isCorrect = (a?: Attempt) => a?.status === 'correct' || a?.status === 'self-correct'
