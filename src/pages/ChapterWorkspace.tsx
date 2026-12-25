import { AlertCircle, BookOpenText, CheckCircle2, CircleDot, ClipboardCheck, Dumbbell, FileText, Lightbulb, ListChecks, MessageCircle, Sigma } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { CalcPanel } from '../components/Calc'
import { CorrectionView } from '../components/Correction'
import { FormulaCard, SummaryBlock } from '../components/Notes'
import { QuestionCard } from '../components/QuestionCard'
import { inline, Rich } from '../components/Rich'
import { Badge, Button, Card, Collapsible, PriorityBadge, ProgressBar } from '../components/ui'
import { Visual } from '../components/Visuals'
import { allQuestions, chapters, conceptById, getChapter, profExercises } from '../data'
import type { Chapter, Concept, ProfExercise } from '../data/types'
import { chapterStats, TABS, type TabId } from '../lib/stats'
import { isCorrect, useProgress } from '../store/progress'

const TAB_META: Record<TabId, { label: string; icon: typeof BookOpenText }> = {
  comprendre: { label: 'Comprendre', icon: Lightbulb },
  resume: { label: 'Résumé', icon: BookOpenText },
  formules: { label: 'Formules', icon: Sigma },
  pratique: { label: 'Entraînement', icon: Dumbbell },
  exercices: { label: 'Exercices du prof', icon: FileText },
  corrections: { label: 'Corrections', icon: ClipboardCheck },
}

export function ChapterWorkspace() {
  const { chapterId = '', tab } = useParams()
  const chapter = getChapter(chapterId)
  const { state, visitTab, setChapterCompleted, logActivity } = useProgress()
  const { hash } = useLocation()
  const active = (TABS as readonly string[]).includes(tab ?? '') ? (tab as TabId) : null

  useEffect(() => {
    if (chapter && active) {
      visitTab(chapter.id, active)
      logActivity({ label: `Ch. ${chapter.number} · ${TAB_META[active].label}`, link: `/chapitres/${chapter.id}/${active}`, kind: 'lesson' })
    }
  }, [chapter, active, visitTab, logActivity])

  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
    return () => clearTimeout(t)
  }, [hash, active])

  if (!chapter) return <Navigate to="/chapitres" replace />
  if (!active) return <Navigate to={`/chapitres/${chapter.id}/comprendre`} replace />

  const st = chapterStats(state, chapter.id)
  const visited = state.tabsVisited[chapter.id] ?? []

  return (
    <>
      <div className="mb-6">
        <div className="text-[12px] text-zinc-400"><Link to="/chapitres" className="hover:text-zinc-600">Mes chapitres</Link> / Chapitre {chapter.number}</div>
        <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">{chapter.title}</h1>
            <p className="mt-1 text-[14px] text-zinc-500">{chapter.description}</p>
            <p className="mt-1 text-[12px] text-zinc-400">Sources : {chapter.sourceFiles.join(' · ')}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-36"><div className="mb-1 flex justify-between text-[12px] text-zinc-500"><span>Progression</span><span>{st.pct}%</span></div><ProgressBar value={st.pct} tone={st.completed ? 'green' : 'accent'} /></div>
            <Button variant={st.completed ? 'secondary' : 'primary'} size="sm" onClick={() => setChapterCompleted(chapter.id, !st.completed)}>
              <CheckCircle2 className="h-4 w-4" /> {st.completed ? 'Terminé ✓' : 'Marquer terminé'}
            </Button>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-20 -mx-1 mb-6 no-scrollbar overflow-x-auto bg-cream/95 px-1 py-2 backdrop-blur">
        <div className="nb-sm inline-flex min-w-max gap-1 p-1">
          {TABS.map((t) => {
            const M = TAB_META[t]
            const on = t === active
            return (
              <Link key={t} to={`/chapitres/${chapter.id}/${t}`} className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-colors ${on ? 'bg-ink text-white' : 'text-zinc-600 hover:bg-lime-soft hover:text-ink'}`}>
                <M.icon className="h-4 w-4" /> {M.label}
                {visited.includes(t) && !on && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" title="Déjà consulté" />}
              </Link>
            )
          })}
        </div>
      </div>

      <div className="fade-in" key={active}>
        {active === 'comprendre' && <Understand chapter={chapter} />}
        {active === 'resume' && <Summary chapter={chapter} />}
        {active === 'formules' && <Formulas chapter={chapter} />}
        {active === 'pratique' && <Practice chapter={chapter} />}
        {active === 'exercices' && <ProfList chapter={chapter} />}
        {active === 'corrections' && <Corrections chapter={chapter} />}
      </div>
    </>
  )
}

/* ─────────────── TAB 1 — COMPRENDRE ─────────────── */

function ConceptBlock({ c, n }: { c: Concept; n: number }) {
  const rows: [string, string, typeof Lightbulb][] = [
    ['Pourquoi ça existe ?', c.why, CircleDot],
    ['Comment ça marche ?', c.how, ListChecks],
    ['Exemple concret', c.realExample, BookOpenText],
    ['Exemple chiffré', c.mathExample, Sigma],
  ]
  return (
    <Card id={c.id} className="scroll-mt-28 p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-50 text-[13px] font-semibold text-accent-700">{n}</span>
        <h3 className="flex-1 text-[17px] font-semibold text-zinc-900">{c.title}</h3>
        <PriorityBadge p={c.priority} />
      </div>
      <div className="rounded-xl border-2 border-ink bg-lime-soft px-4 py-3 text-[14.5px] text-zinc-800"><div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-zinc-400">En simple</div><Rich text={c.simple} /></div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {rows.map(([label, text, Icon]) => (
          <div key={label}>
            <div className="mb-1 flex items-center gap-1.5 text-[12px] font-semibold text-zinc-500"><Icon className="h-3.5 w-3.5" /> {label}</div>
            <Rich text={text} className="text-[14px] text-zinc-700" />
          </div>
        ))}
      </div>
      {c.visual && <Visual kind={c.visual} />}
      {c.derja && (
        <div className="mt-3 flex gap-2 rounded-lg bg-emerald-50/70 px-3.5 py-2.5 text-[13.5px] text-emerald-900 border-2 border-ink ring-emerald-100">
          <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /><span><span className="font-semibold">Bel tounsi · </span>{c.derja}</span>
        </div>
      )}
      {c.terms && (
        <div className="mt-3 flex flex-wrap gap-2">
          {c.terms.map(([t, d]) => <span key={t} className="rounded-md bg-white px-2 py-1 text-[12px] text-zinc-600 border-2 border-ink ring-zinc-200"><b className="text-zinc-800">{t}</b> : {d}</span>)}
        </div>
      )}
      <div className="mt-3 rounded-lg bg-rose-50/60 px-3.5 py-2.5 border-2 border-ink ring-rose-100">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-rose-700"><AlertCircle className="h-3.5 w-3.5" /> Idées fausses fréquentes</div>
        <ul className="space-y-0.5 text-[13px] text-rose-900/80">{c.misconceptions.map((m, i) => <li key={i} className="flex gap-1.5"><span>•</span><span>{inline(m)}</span></li>)}</ul>
      </div>
      {c.calc && <div className="mt-3"><CalcPanel guide={c.calc} /></div>}
    </Card>
  )
}

function Understand({ chapter }: { chapter: Chapter }) {
  const [onlyA, setOnlyA] = useState(false)
  const list = chapter.concepts.filter((c) => !onlyA || c.priority === 'A')
  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-20 space-y-1">
          <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-400">Concepts</div>
          {chapter.concepts.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(c.id)?.scrollIntoView({ behavior: 'smooth' }) }} className="flex items-start gap-2 rounded-md px-2 py-1.5 text-[12.5px] text-zinc-600 hover:bg-zinc-100">
              <span className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${c.priority === 'A' ? 'bg-rose-500' : c.priority === 'B' ? 'bg-amber-400' : 'bg-zinc-300'}`} />
              <span>{i + 1}. {c.title}</span>
            </a>
          ))}
          <label className="mt-3 flex cursor-pointer items-center gap-2 px-2 text-[12px] text-zinc-500"><input type="checkbox" checked={onlyA} onChange={(e) => setOnlyA(e.target.checked)} className="accent-[var(--color-accent-600)]" /> Essentiel uniquement</label>
        </div>
      </aside>
      <div className="space-y-5">
        {list.map((c) => <ConceptBlock key={c.id} c={c} n={chapter.concepts.indexOf(c) + 1} />)}
      </div>
    </div>
  )
}

/* ─────────────── TAB 2 — RÉSUMÉ ─────────────── */

function Summary({ chapter }: { chapter: Chapter }) {
  return (
    <div className="space-y-4">
      <p className="text-[13px] text-zinc-500">Fiche de révision au format « cahier » : définitions surlignées en violet, à retenir en noir, pièges en rouge, comparaisons en tableaux.</p>
      {chapter.summary.map((s, i) => <SummaryBlock key={i} s={s} defaultOpen={s.priority !== 'C'} />)}
    </div>
  )
}

/* ─────────────── TAB 3 — FORMULES ─────────────── */

function Formulas({ chapter }: { chapter: Chapter }) {
  const all = chapter.formulas
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {all.map((f) => (
          <a key={f.id} href={`#${f.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(f.id)?.scrollIntoView({ behavior: 'smooth' }) }} className="rounded-full bg-white px-3 py-1 text-[12px] text-zinc-600 border-2 border-ink ring-zinc-200 hover:bg-zinc-50">{f.name}</a>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">{all.map((f) => <FormulaCard key={f.id} f={f} confuse={globalFormula(f.confuseWith)} />)}</div>
    </div>
  )
}

const globalFormula = (id?: string) => (id ? chapters.flatMap((c) => c.formulas).find((f) => f.id === id) : undefined)

/* ─────────────── TAB 4 — ENTRAÎNEMENT ─────────────── */

function Practice({ chapter }: { chapter: Chapter }) {
  const { state } = useProgress()
  const qs = chapter.practice.questions
  const done = qs.filter((q) => isCorrect(state.attempts[q.id])).length
  return (
    <div className="space-y-4">
      <Card className="p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Dumbbell className="h-4 w-4 text-accent-600" />
          <h3 className="flex-1 text-[16px] font-semibold text-zinc-900">{chapter.practice.title}</h3>
          <Badge tone="blue">Généré par StatLab</Badge>
          <Badge tone={done === qs.length ? 'green' : 'zinc'}>{done}/{qs.length} réussies</Badge>
        </div>
        <Rich text={chapter.practice.context} className="text-[14.5px] text-zinc-700" />
        <p className="mt-3 text-[12.5px] text-zinc-500">Réponds d’abord. Les indices sont là si tu bloques ; la correction ne s’ouvre qu’après une tentative.</p>
      </Card>
      {qs.map((q, i) => <QuestionCard key={q.id} q={q} index={i + 1} label={`Entraînement Ch. ${chapter.number} · Q${i + 1}`} link={`/chapitres/${chapter.id}/pratique`} />)}
    </div>
  )
}

/* ─────────────── TAB 5 — EXERCICES DU PROF ─────────────── */

const SOURCE_LABEL = { feuille: 'Feuille d’exercices', ds: 'DS', cours: 'Exemple du cours' } as const

export function ProfExerciseCard({ e, withQuestions = true }: { e: ProfExercise; withQuestions?: boolean }) {
  const { state } = useProgress()
  const done = e.questions.filter((q) => state.attempts[q.id]).length
  const right = e.questions.filter((q) => isCorrect(state.attempts[q.id])).length
  const status = done === 0 ? 'À faire' : done < e.questions.length ? 'En cours' : 'Terminé'
  return (
    <Card id={e.id} className="scroll-mt-28 p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge tone={e.sourceKind === 'ds' ? 'red' : e.sourceKind === 'feuille' ? 'accent' : 'zinc'}>{SOURCE_LABEL[e.sourceKind]}</Badge>
        <h3 className="flex-1 text-[16px] font-semibold text-zinc-900">{e.title}</h3>
        <span className="text-[12px] text-zinc-400">Difficulté {'●'.repeat(e.difficulty)}{'○'.repeat(3 - e.difficulty)}</span>
        <Badge tone={status === 'Terminé' ? 'green' : status === 'En cours' ? 'amber' : 'zinc'}>{status} · {right}/{e.questions.length}</Badge>
      </div>
      <div className="mb-3 text-[12px] text-zinc-400">Source : {e.source}</div>
      <div className="paper nb-sm p-4 text-[14.5px] text-zinc-800"><Rich text={e.statement} /></div>
      {e.flags && (
        <div className="mt-3 space-y-1 rounded-lg bg-amber-50 px-3.5 py-2.5 text-[13px] text-amber-900 border-2 border-ink ring-amber-200">
          {e.flags.map((f, i) => <div key={i} className="flex gap-1.5"><AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {f}</div>)}
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {e.concepts.map((id) => { const c = conceptById(id); return c ? <Link key={id} to={`/chapitres/${c.chapterId}/comprendre#${id}`}><Badge tone="accent">{c.title}</Badge></Link> : null })}
      </div>
      <div className="mt-3 grid gap-2 md:grid-cols-2">
        <Collapsible tone="hint" title="Comment reconnaître ce que demande le prof ?" icon={<Lightbulb className="h-4 w-4 text-sky-600" />}><Rich text={e.recognition} className="text-[13.5px]" /></Collapsible>
        <Collapsible tone="hint" title="Stratégie de résolution" icon={<ListChecks className="h-4 w-4 text-sky-600" />}><Rich text={e.strategy} className="text-[13.5px]" /></Collapsible>
      </div>
      {withQuestions && (
        <div className="mt-4 space-y-3">
          {e.questions.map((q, i) => <QuestionCard key={q.id} q={q} index={i + 1} label={`${e.title} · Q${i + 1}`} link={`/chapitres/${e.chapterId}/exercices#${e.id}`} />)}
        </div>
      )}
    </Card>
  )
}

function ProfList({ chapter }: { chapter: Chapter }) {
  const list = profExercises.filter((e) => e.chapterId === chapter.id)
  const [filter, setFilter] = useState<'all' | 'feuille' | 'ds' | 'cours'>('all')
  const shown = list.filter((e) => filter === 'all' || e.sourceKind === filter)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-[13px]">
        <span className="text-zinc-500">Source :</span>
        {(['all', 'feuille', 'ds', 'cours'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3 py-1 border-2 border-ink ${filter === f ? 'bg-ink text-white ring-ink' : 'bg-white text-zinc-600 ring-zinc-200 hover:bg-zinc-50'}`}>
            {f === 'all' ? 'Tout' : SOURCE_LABEL[f]} ({f === 'all' ? list.length : list.filter((e) => e.sourceKind === f).length})
          </button>
        ))}
      </div>
      <p className="text-[12.5px] text-zinc-500">Énoncés et valeurs recopiés de tes documents. Les « exemples du cours » viennent des diapositives ; quand le prof n’a pas fourni de correction, c’est signalé.</p>
      {shown.length === 0 && <Card className="p-6 text-[14px] text-zinc-500">Aucun exercice de ce type pour ce chapitre.</Card>}
      {shown.map((e) => <ProfExerciseCard key={e.id} e={e} />)}
    </div>
  )
}

/* ─────────────── TAB 6 — CORRECTIONS ─────────────── */

function Corrections({ chapter }: { chapter: Chapter }) {
  const { state, viewCorrection } = useProgress()
  const refs = allQuestions.filter((r) => r.chapterId === chapter.id)
  const groups = [...new Map(refs.map((r) => [r.exerciseId, r])).values()]
  const [openId, setOpenId] = useState<string | null>(null)
  const nav = useNavigate()
  return (
    <div className="space-y-5">
      <p className="text-[13px] text-zinc-500">Toutes les corrections du chapitre, au format examen : question → méthode → formule → application → calcul → résultat → <b>réponse à écrire</b> → calculatrice → erreurs. Une correction s’ouvre ici même si tu n’as pas répondu : utilise-la pour réviser, pas pour éviter l’effort 😉</p>
      {groups.map((g) => (
        <Card key={g.exerciseId} className="p-4">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge tone={g.authentic ? 'accent' : 'blue'}>{g.authentic ? 'Prof' : 'Entraînement'}</Badge>
            <h3 className="flex-1 text-[15px] font-semibold text-zinc-900">{g.exerciseTitle}</h3>
            <Button size="sm" variant="ghost" onClick={() => nav(g.authentic ? `/chapitres/${chapter.id}/exercices#${g.exerciseId}` : `/chapitres/${chapter.id}/pratique`)}>Refaire l’exercice</Button>
          </div>
          <div className="divide-y divide-zinc-100">
            {refs.filter((r) => r.exerciseId === g.exerciseId).map((r, i) => {
              const a = state.attempts[r.q.id]
              const open = openId === r.q.id
              return (
                <div key={r.q.id} className="py-2">
                  <button className="flex w-full items-start gap-3 text-left" onClick={() => { setOpenId(open ? null : r.q.id); viewCorrection(r.q.id) }}>
                    <span className="mt-0.5 text-[12px] font-semibold text-zinc-400">Q{i + 1}</span>
                    <span className="flex-1 text-[14px] text-zinc-700"><Rich text={r.q.prompt} /></span>
                    {a ? (isCorrect(a) ? <Badge tone="green">réussi</Badge> : <Badge tone="red">à revoir</Badge>) : <Badge>non tenté</Badge>}
                  </button>
                  {open && <div className="mt-3 pl-7"><CorrectionView c={r.q.correction} /></div>}
                </div>
              )
            })}
          </div>
        </Card>
      ))}
    </div>
  )
}
