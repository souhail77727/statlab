import { ArrowRight, CheckCircle2, FileQuestion, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { chapters, missingChapters, profExercises } from '../data'
import { chapterStats } from '../lib/stats'
import { useProgress } from '../store/progress'
import { Card, PageHeader, ProgressBar } from '../components/ui'

export function Chapters() {
  const { state } = useProgress()
  return (
    <>
      <PageHeader eyebrow="Mes chapitres" title="Le cours, optimisé pour l’examen" description="Chaque chapitre a son espace de travail : comprendre, résumé, formules, entraînement, exercices du prof et corrections. Les concepts sont classés Essentiel / Utile / Secondaire selon les exercices de ton professeur." />
      <div className="grid gap-4">
        {chapters.map((c) => {
          const st = chapterStats(state, c.id)
          const prio = { A: c.concepts.filter((k) => k.priority === 'A').length, B: c.concepts.filter((k) => k.priority === 'B').length }
          return (
            <Link key={c.id} to={`/chapitres/${c.id}`} className="group">
              <Card className="flex flex-col gap-4 p-5 nb-hover sm:flex-row sm:items-center">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-semibold ${st.completed ? 'bg-emerald-500 text-white' : 'bg-ink text-white'}`}>{st.completed ? <CheckCircle2 className="h-6 w-6" /> : c.number}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-[16px] font-semibold text-zinc-900 group-hover:text-accent-700">{c.title}</div>
                  <p className="mt-0.5 text-[13.5px] text-zinc-500">{c.description}</p>
                  <div className="mt-2 flex flex-wrap gap-3 text-[12px] text-zinc-500">
                    <span><b className="text-rose-600">{prio.A}</b> concepts essentiels</span>
                    <span><b className="text-amber-600">{prio.B}</b> utiles</span>
                    <span>{c.formulas.length} formules</span>
                    <span className="flex items-center gap-1"><FileText className="h-3 w-3" />{profExercises.filter((e) => e.chapterId === c.id).length} exercices du prof</span>
                  </div>
                </div>
                <div className="w-full sm:w-44">
                  <div className="mb-1 flex justify-between text-[12px] text-zinc-500"><span>Progression</span><span>{st.pct}%</span></div>
                  <ProgressBar value={st.pct} tone={st.completed ? 'green' : 'accent'} />
                </div>
                <ArrowRight className="hidden h-5 w-5 text-zinc-300 group-hover:text-zinc-500 sm:block" />
              </Card>
            </Link>
          )
        })}
        {missingChapters.map((m) => (
          <Card key={m.number} className="flex items-center gap-4 border-dashed bg-zinc-50/60 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-200 text-zinc-500"><FileQuestion className="h-6 w-6" /></div>
            <div>
              <div className="text-[15px] font-semibold text-zinc-500">Chapitre {m.number} · {m.title} — document manquant</div>
              <p className="text-[13px] text-zinc-500">{m.note}</p>
            </div>
          </Card>
        ))}
      </div>
    </>
  )
}
