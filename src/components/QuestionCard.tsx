import { CheckCircle2, Eye, Lightbulb, RotateCcw, XCircle } from 'lucide-react'
import { useState } from 'react'
import type { Question } from '../data/types'
import { parseNum } from '../lib/stats'
import { isCorrect, useProgress } from '../store/progress'
import { CorrectionView } from './Correction'
import { inline, Rich } from './Rich'
import { Badge, Button } from './ui'

interface Props {
  q: Question
  index?: number
  label: string
  link: string
  /** exam mode: no hint, no instant feedback; parent collects the answer */
  examMode?: boolean
  onExamAnswer?: (value: string) => void
  examValue?: string
}

export function gradeAnswer(q: Question, raw: string): boolean | null {
  const a = q.answer
  if (a.type === 'number') {
    const n = parseNum(raw)
    if (n === null) return null
    return Math.abs(n - a.value) <= Math.max(a.tol, 1e-9)
  }
  if (a.type === 'choice') return raw === '' ? null : Number(raw) === a.correct
  return null
}

export function QuestionCard({ q, index, label, link, examMode, onExamAnswer, examValue }: Props) {
  const { state, recordAttempt, viewCorrection } = useProgress()
  const prev = state.attempts[q.id]
  const [value, setValue] = useState(examMode ? (examValue ?? '') : (prev?.answer ?? ''))
  const [hint, setHint] = useState(false)
  const [feedback, setFeedback] = useState<'ok' | 'ko' | 'invalid' | null>(null)
  const [showCorr, setShowCorr] = useState(false)

  const set = (v: string) => {
    setValue(v)
    setFeedback(null)
    onExamAnswer?.(v)
  }

  const check = () => {
    const g = gradeAnswer(q, value)
    if (g === null) {
      setFeedback('invalid')
      return
    }
    setFeedback(g ? 'ok' : 'ko')
    recordAttempt(q.id, g ? 'correct' : 'incorrect', value, label, link)
  }

  const reveal = () => {
    setShowCorr(true)
    viewCorrection(q.id)
  }

  const answered = !!prev
  const canReveal = answered || feedback !== null || (q.answer.type === 'open' && !!value.trim())
  const status = prev ? (isCorrect(prev) ? 'ok' : 'ko') : null

  return (
    <div className="nb-sm !rounded-2xl p-4">
      <div className="mb-2 flex items-start gap-3">
        {index !== undefined && <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-ink text-[12px] font-semibold text-white">{index}</span>}
        <div className="flex-1 text-[14.5px] text-zinc-800"><Rich text={q.prompt} /></div>
        {!examMode && status === 'ok' && <Badge tone="green"><CheckCircle2 className="h-3 w-3" /> Réussi</Badge>}
        {!examMode && status === 'ko' && <Badge tone="red"><XCircle className="h-3 w-3" /> À revoir</Badge>}
      </div>

      <div className="ml-0 sm:ml-9">
        {q.answer.type === 'number' && (
          <div className="flex flex-wrap items-center gap-2">
            <input
              value={value}
              onChange={(e) => set(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !examMode && check()}
              inputMode="decimal"
              placeholder="Ta réponse (ex. 1,633)"
              className="h-9 w-48 rounded-xl border-2 border-ink bg-white px-3 font-mono text-sm outline-none focus:ring-4 focus:ring-accent-200"
            />
            {q.answer.unit && <span className="text-[13px] text-zinc-500">{q.answer.unit}</span>}
          </div>
        )}
        {q.answer.type === 'choice' && (
          <div className="grid gap-1.5">
            {q.answer.options.map((o, i) => (
              <label key={i} className={`flex cursor-pointer items-center gap-2.5 rounded-xl border-2 border-ink px-3 py-2 text-[14px] transition-colors ${value === String(i) ? 'bg-lime shadow-[var(--shadow-nb-sm)]' : 'bg-white hover:bg-lime-soft'}`}>
                <input type="radio" className="accent-[var(--color-accent-600)]" checked={value === String(i)} onChange={() => set(String(i))} />
                {inline(o)}
              </label>
            ))}
          </div>
        )}
        {q.answer.type === 'open' && (
          <textarea
            value={value}
            onChange={(e) => set(e.target.value)}
            rows={3}
            placeholder="Rédige ta réponse comme sur la copie…"
            className="w-full rounded-xl border-2 border-ink bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-accent-200"
          />
        )}

        {!examMode && (
          <>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {q.answer.type !== 'open' ? (
                <Button variant="primary" size="sm" onClick={check} disabled={!value.trim()}>Vérifier</Button>
              ) : (
                <Button variant="primary" size="sm" onClick={reveal} disabled={!value.trim()} title="Écris d’abord ta réponse">Comparer avec la correction</Button>
              )}
              <Button variant="ghost" size="sm" onClick={() => setHint((h) => !h)}><Lightbulb className="h-3.5 w-3.5" /> Indice</Button>
              <Button variant="ghost" size="sm" onClick={reveal} disabled={!canReveal} title={canReveal ? undefined : 'Tente une réponse avant de voir la correction'}>
                <Eye className="h-3.5 w-3.5" /> Correction
              </Button>
              {(feedback || answered) && q.answer.type !== 'open' && (
                <Button variant="ghost" size="sm" onClick={() => { set(''); setShowCorr(false) }}><RotateCcw className="h-3.5 w-3.5" /> Réessayer</Button>
              )}
            </div>

            {feedback === 'invalid' && <p className="mt-2 text-[13px] text-amber-700">Entre un nombre (virgule ou point acceptés).</p>}
            {feedback === 'ok' && <p className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-emerald-700"><CheckCircle2 className="h-4 w-4" /> Correct ! Compare quand même ta rédaction avec la correction.</p>}
            {feedback === 'ko' && <p className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-rose-700"><XCircle className="h-4 w-4" /> Pas encore. Relis l’indice, puis réessaie ou ouvre la correction.</p>}

            {hint && <div className="fade-in mt-2 rounded-lg bg-sky-50 px-3 py-2 text-[13px] text-sky-900 border-2 border-ink ring-sky-100"><span className="font-semibold">Indice · </span>{inline(q.hint)}</div>}

            {showCorr && (
              <div className="mt-4 border-t border-dashed border-ink/30 pt-4">
                <CorrectionView c={q.correction} />
                {q.answer.type === 'open' && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 rounded-lg bg-zinc-50 p-3 text-[13px]">
                    <span className="text-zinc-600">Auto-évaluation :</span>
                    <Button size="sm" onClick={() => recordAttempt(q.id, 'self-correct', value, label, link)}><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> J’avais l’essentiel</Button>
                    <Button size="sm" onClick={() => recordAttempt(q.id, 'self-incorrect', value, label, link)}><XCircle className="h-3.5 w-3.5 text-rose-600" /> Je dois revoir</Button>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
