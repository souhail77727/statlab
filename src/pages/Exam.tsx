import { CheckCircle2, ChevronLeft, ChevronRight, Clock, Flag, Play, RotateCcw, XCircle } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { CorrectionView } from '../components/Correction'
import { gradeAnswer, QuestionCard } from '../components/QuestionCard'
import { inline, Rich } from '../components/Rich'
import { Badge, Button, Card, Collapsible, ConfirmButton, PageHeader } from '../components/ui'
import { allQuestions, chapters, profExercises, type QuestionRef } from '../data'
import { fmtDate } from '../lib/stats'
import { useProgress } from '../store/progress'

type Phase = 'setup' | 'running' | 'done'

const gradable = allQuestions.filter((r) => r.q.answer.type !== 'open')

function shuffle<T>(a: T[]): T[] {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

export function Exam() {
  const { state, recordAttempt, addExam } = useProgress()
  const [phase, setPhase] = useState<Phase>('setup')
  const [sel, setSel] = useState<string[]>(chapters.map((c) => c.id))
  const [mode, setMode] = useState<'prof' | 'mix'>('prof')
  const [count, setCount] = useState(10)
  const [minutes, setMinutes] = useState(30)
  const [questions, setQuestions] = useState<QuestionRef[]>([])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [idx, setIdx] = useState(0)
  const [endAt, setEndAt] = useState(0)
  const [now, setNow] = useState(Date.now())

  const pool = useMemo(() => gradable.filter((r) => sel.includes(r.chapterId) && (mode === 'mix' || r.authentic)), [sel, mode])

  useEffect(() => {
    if (phase !== 'running' || !endAt) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [phase, endAt])

  const remaining = endAt ? Math.max(0, endAt - now) : 0

  const finish = () => {
    let score = 0
    for (const r of questions) {
      const g = gradeAnswer(r.q, answers[r.q.id] ?? '')
      if (g) score++
      if (answers[r.q.id]?.trim()) recordAttempt(r.q.id, g ? 'correct' : 'incorrect', answers[r.q.id], `Examen · ${r.exerciseTitle}`, '/examen')
    }
    addExam({ at: Date.now(), score, total: questions.length, chapters: sel, authenticOnly: mode === 'prof' })
    setPhase('done')
  }

  useEffect(() => {
    if (phase === 'running' && endAt && remaining === 0) finish()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, phase, endAt])

  const start = () => {
    // keep questions of the same exercise together, in their original order
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length))
    const order = new Map(allQuestions.map((r, i) => [r.q.id, i]))
    const byEx = new Map<string, QuestionRef[]>()
    picked.forEach((r) => byEx.set(r.exerciseId, [...(byEx.get(r.exerciseId) ?? []), r]))
    const ordered = shuffle([...byEx.values()]).flatMap((g) => g.sort((a, b) => order.get(a.q.id)! - order.get(b.q.id)!))
    setQuestions(ordered)
    setAnswers({})
    setIdx(0)
    setEndAt(minutes ? Date.now() + minutes * 60_000 : 0)
    setNow(Date.now())
    setPhase('running')
  }

  if (phase === 'setup') {
    return (
      <>
        <PageHeader eyebrow="Simulateur d’examen" title="Examen blanc chronométré" description="Questions tirées au hasard. Les exercices authentiques de ton professeur sont clairement séparés des questions générées par StatLab. Seules les questions à réponse vérifiable (nombre ou choix) sont notées." />
        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <Card className="space-y-6 p-6">
            <div>
              <div className="mb-2 text-[13px] font-semibold text-zinc-800">1. Chapitres</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {chapters.map((c) => (
                  <label key={c.id} className={`flex cursor-pointer items-center gap-2.5 rounded-xl border-2 border-ink px-3 py-2 text-[13.5px] ${sel.includes(c.id) ? 'bg-lime shadow-[var(--shadow-nb-sm)]' : 'bg-white hover:bg-lime-soft'}`}>
                    <input type="checkbox" className="accent-[var(--color-accent-600)]" checked={sel.includes(c.id)} onChange={(e) => setSel((s) => (e.target.checked ? [...s, c.id] : s.filter((x) => x !== c.id)))} />
                    Ch. {c.number} · {c.short}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-[13px] font-semibold text-zinc-800">2. Origine des questions</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {([['prof', 'Exercices du prof uniquement', 'Feuilles, DS et exemples du cours'], ['mix', 'Prof + entraînement', 'Ajoute les questions générées (marquées)']] as const).map(([v, l, d]) => (
                  <label key={v} className={`flex cursor-pointer gap-2.5 rounded-xl border-2 border-ink px-3 py-2 ${mode === v ? 'bg-lime shadow-[var(--shadow-nb-sm)]' : 'bg-white hover:bg-lime-soft'}`}>
                    <input type="radio" className="mt-1 accent-[var(--color-accent-600)]" checked={mode === v} onChange={() => setMode(v)} />
                    <span><span className="block text-[13.5px] text-zinc-800">{l}</span><span className="text-[12px] text-zinc-500">{d}</span></span>
                  </label>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="mb-2 text-[13px] font-semibold text-zinc-800">3. Nombre de questions</div>
                <div className="flex gap-1.5">{[5, 10, 15, 20].map((n) => <button key={n} onClick={() => setCount(n)} className={`h-9 w-12 rounded-lg text-sm border-2 border-ink ${count === n ? 'bg-ink text-white ring-ink' : 'bg-white ring-zinc-200 hover:bg-zinc-50'}`}>{n}</button>)}</div>
              </div>
              <div>
                <div className="mb-2 text-[13px] font-semibold text-zinc-800">4. Durée</div>
                <div className="flex flex-wrap gap-1.5">{[0, 15, 30, 45, 60].map((n) => <button key={n} onClick={() => setMinutes(n)} className={`h-9 rounded-lg px-3 text-sm border-2 border-ink ${minutes === n ? 'bg-ink text-white ring-ink' : 'bg-white ring-zinc-200 hover:bg-zinc-50'}`}>{n ? `${n} min` : 'Libre'}</button>)}</div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-zinc-100 pt-4">
              <span className="text-[13px] text-zinc-500">{pool.length} question(s) disponibles · {Math.min(count, pool.length)} seront tirées</span>
              <Button variant="primary" onClick={start} disabled={pool.length === 0}><Play className="h-4 w-4" /> Commencer</Button>
            </div>
          </Card>
          <Card className="p-5">
            <div className="mb-3 text-[13px] font-semibold text-zinc-800">Historique</div>
            {state.exams.length === 0 && <p className="text-[13px] text-zinc-500">Aucun examen blanc pour l’instant.</p>}
            <div className="space-y-2">
              {state.exams.slice(0, 8).map((e, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 text-[13px]">
                  <span className="text-zinc-500">{fmtDate(e.at)} · {e.authenticOnly ? 'prof' : 'mixte'}</span>
                  <span className="font-semibold text-zinc-900">{e.score}/{e.total} <span className="font-normal text-zinc-400">({Math.round((e.score / e.total) * 20 * 10) / 10}/20)</span></span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </>
    )
  }

  if (phase === 'running') {
    const r = questions[idx]
    const ex = profExercises.find((e) => e.id === r.exerciseId)
    const chapter = chapters.find((c) => c.id === r.chapterId)!
    const mm = Math.floor(remaining / 60000)
    const ss = Math.floor((remaining % 60000) / 1000)
    const answered = questions.filter((x) => answers[x.q.id]?.trim()).length
    return (
      <>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[12px] font-medium uppercase tracking-wide text-accent-600">Examen blanc en cours</div>
            <div className="text-[13px] text-zinc-500">{answered}/{questions.length} répondues</div>
          </div>
          <div className="flex items-center gap-3">
            {endAt ? <span className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-sm border-2 border-ink ${remaining < 120_000 ? 'bg-rose-50 text-rose-700 ring-rose-200' : 'bg-white text-zinc-800 ring-zinc-200'}`}><Clock className="h-4 w-4" />{String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}</span> : <Badge>Temps libre</Badge>}
            <ConfirmButton variant="primary" confirmLabel={`Confirmer (${answered}/${questions.length} répondues)`} onConfirm={finish}><Flag className="h-4 w-4" /> Rendre la copie</ConfirmButton>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {questions.map((x, i) => (
            <button key={x.q.id} onClick={() => setIdx(i)} className={`h-8 w-8 rounded-md text-[12px] font-medium border-2 border-ink ${i === idx ? 'bg-ink text-white ring-ink' : answers[x.q.id]?.trim() ? 'bg-accent-50 text-accent-700 ring-accent-200' : 'bg-white text-zinc-500 ring-zinc-200'}`}>{i + 1}</button>
          ))}
        </div>

        <Card className="p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge tone={r.authentic ? 'accent' : 'blue'}>{r.authentic ? 'Exercice du professeur (authentique)' : 'Question générée par StatLab'}</Badge>
            <Badge>Ch. {chapter.number}</Badge>
            <span className="text-[12px] text-zinc-400">{r.source}</span>
          </div>
          <div className="mb-3 text-[15px] font-semibold text-zinc-900">{r.exerciseTitle}</div>
          <Collapsible title="Énoncé de l’exercice" defaultOpen>
            <div className="paper rounded-md p-3 text-[14px]"><Rich text={ex ? ex.statement : chapter.practice.context} /></div>
          </Collapsible>
          <div className="mt-4">
            <QuestionCard key={r.q.id} q={r.q} index={idx + 1} label="" link="/examen" examMode examValue={answers[r.q.id]} onExamAnswer={(v) => setAnswers((a) => ({ ...a, [r.q.id]: v }))} />
          </div>
          <div className="mt-4 flex justify-between">
            <Button size="sm" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}><ChevronLeft className="h-4 w-4" /> Précédente</Button>
            <Button size="sm" onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))} disabled={idx === questions.length - 1}>Suivante <ChevronRight className="h-4 w-4" /></Button>
          </div>
        </Card>
      </>
    )
  }

  // results
  const results = questions.map((r) => ({ r, ok: gradeAnswer(r.q, answers[r.q.id] ?? '') === true }))
  const score = results.filter((x) => x.ok).length
  const on20 = Math.round((score / Math.max(1, questions.length)) * 20 * 10) / 10
  return (
    <>
      <PageHeader eyebrow="Résultats" title={`${score} / ${questions.length} — soit ${on20} / 20`} description="Chaque question est corrigée ci-dessous avec la méthode d’examen. Tes réponses ont été ajoutées à ta progression." right={<Button variant="primary" onClick={() => setPhase('setup')}><RotateCcw className="h-4 w-4" /> Nouvel examen</Button>} />
      <div className="space-y-3">
        {results.map(({ r, ok }, i) => (
          <Card key={r.q.id} className="p-4">
            <div className="flex flex-wrap items-start gap-3">
              {ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-500" /> : <XCircle className="mt-0.5 h-5 w-5 text-rose-500" />}
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] text-zinc-400">Q{i + 1} · {r.exerciseTitle} <Badge tone={r.authentic ? 'accent' : 'blue'}>{r.authentic ? 'Prof' : 'Généré'}</Badge></div>
                <Rich text={r.q.prompt} className="text-[14px] text-zinc-800" />
                <div className="mt-1 text-[13px] text-zinc-500">Ta réponse : <span className="font-mono text-zinc-800">{answers[r.q.id]?.trim() ? (r.q.answer.type === 'choice' ? inline(r.q.answer.options[Number(answers[r.q.id])] ?? '') : answers[r.q.id]) : '— (vide)'}</span></div>
              </div>
            </div>
            <div className="mt-3 pl-8"><Collapsible title="Voir la correction"><CorrectionView c={r.q.correction} /></Collapsible></div>
          </Card>
        ))}
      </div>
    </>
  )
}
