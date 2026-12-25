import { ArrowRight, CheckCircle2, Eye, Target, Timer, Trash2, XCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Card, ConfirmButton, PageHeader, ProgressBar, SectionTitle, Stat } from '../components/ui'
import { allQuestions, chapters, profExercises } from '../data'
import { chapterStats, fmtDate, globalStats, recommendations, TABS, weakConcepts } from '../lib/stats'
import { isCorrect, useProgress } from '../store/progress'

export function ProgressPage() {
  const { state, resetAll } = useProgress()
  const g = globalStats(state)
  const weak = weakConcepts(state)
  const recs = recommendations(state)
  const rate = g.attempted ? Math.round((g.correct / g.attempted) * 100) : 0
  const viewed = Object.keys(state.correctionsViewed).length

  return (
    <>
      <PageHeader eyebrow="Progression" title="Où tu en es" description="Tout est enregistré dans ce navigateur (localStorage). Rien n’est envoyé sur Internet." right={<ConfirmButton variant="danger" confirmLabel="Tout effacer (calibration conservée)" onConfirm={resetAll}><Trash2 className="h-4 w-4" /> Réinitialiser</ConfirmButton>} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Préparation globale" value={`${g.overall}%`} icon={<Target className="h-4 w-4" />} />
        <Stat label="Taux de réussite" value={`${rate}%`} sub={`${g.correct} justes · ${g.incorrect} fausses`} icon={<CheckCircle2 className="h-4 w-4" />} />
        <Stat label="Corrections consultées" value={viewed} icon={<Eye className="h-4 w-4" />} />
        <Stat label="Examens blancs" value={state.exams.length} sub={state.exams.length ? `moyenne ${Math.round((state.exams.reduce((a, e) => a + e.score / e.total, 0) / state.exams.length) * 200) / 10}/20` : undefined} icon={<Timer className="h-4 w-4" />} />
      </div>

      <section className="mt-8">
        <SectionTitle>Par chapitre</SectionTitle>
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-[13.5px]">
            <thead className="border-b border-zinc-100 text-left text-[12px] text-zinc-500">
              <tr><th className="px-4 py-2.5 font-medium">Chapitre</th><th className="px-4 py-2.5 font-medium">Onglets lus</th><th className="px-4 py-2.5 font-medium">Questions</th><th className="px-4 py-2.5 font-medium">Exercices du prof</th><th className="px-4 py-2.5 font-medium">Révisé</th><th className="w-48 px-4 py-2.5 font-medium">Progression</th></tr>
            </thead>
            <tbody>
              {chapters.map((c) => {
                const st = chapterStats(state, c.id)
                const ex = profExercises.filter((e) => e.chapterId === c.id)
                const exDone = ex.filter((e) => e.questions.every((q) => state.attempts[q.id])).length
                return (
                  <tr key={c.id} className="border-b border-zinc-50 last:border-0">
                    <td className="px-4 py-3"><Link to={`/chapitres/${c.id}`} className="font-medium text-zinc-800 hover:text-accent-700">Ch. {c.number} · {c.short}</Link>{st.completed && <Badge tone="green" className="ml-2">terminé</Badge>}</td>
                    <td className="px-4 py-3 text-zinc-600">{st.tabs}/{TABS.length}</td>
                    <td className="px-4 py-3 text-zinc-600">{st.correct}/{st.total} <span className="text-zinc-400">({st.attempted} tentées)</span></td>
                    <td className="px-4 py-3 text-zinc-600">{exDone}/{ex.length}</td>
                    <td className="px-4 py-3 text-zinc-500">{state.revisions[c.id] ? fmtDate(state.revisions[c.id]) : '—'}</td>
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><ProgressBar value={st.pct} tone={st.completed ? 'green' : 'accent'} /><span className="w-9 text-right text-[12px] tabular-nums text-zinc-500">{st.pct}%</span></div></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Card>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section>
          <SectionTitle sub="Concepts où tu as au moins une réponse fausse">Points faibles</SectionTitle>
          <Card className="divide-y divide-zinc-100">
            {weak.length === 0 && <div className="p-4 text-[13px] text-zinc-500">Rien à signaler pour l’instant. Réponds à des questions pour voir apparaître tes points faibles.</div>}
            {weak.map((w) => (
              <Link key={w.id} to={`/chapitres/${w.chapterId}/comprendre#${w.id}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-zinc-50">
                <span className="flex-1 text-[13.5px] text-zinc-800">{w.title}</span>
                <span className="text-[12px] text-rose-600">{w.wrong} ✗</span><span className="text-[12px] text-emerald-600">{w.right} ✓</span>
                <ArrowRight className="h-4 w-4 text-zinc-300" />
              </Link>
            ))}
          </Card>

          <SectionTitle>Recommandations</SectionTitle>
          <Card className="divide-y divide-zinc-100">
            {recs.map((r) => (
              <Link key={r.label} to={r.link} className="flex items-center gap-3 px-4 py-2.5 hover:bg-zinc-50">
                <div className="flex-1"><div className="text-[13.5px] text-zinc-800">{r.label}</div><div className="text-[12px] text-zinc-500">{r.detail}</div></div>
                <ArrowRight className="h-4 w-4 text-zinc-300" />
              </Link>
            ))}
          </Card>
        </section>

        <section>
          <SectionTitle sub="Tes 15 dernières réponses">Historique des réponses</SectionTitle>
          <Card className="divide-y divide-zinc-100">
            {Object.keys(state.attempts).length === 0 && <div className="p-4 text-[13px] text-zinc-500">Aucune réponse enregistrée.</div>}
            {Object.entries(state.attempts).sort((a, b) => b[1].at - a[1].at).slice(0, 15).map(([id, a]) => {
              const ref = allQuestions.find((r) => r.q.id === id)
              if (!ref) return null
              return (
                <Link key={id} to={ref.origin === 'prof' ? `/chapitres/${ref.chapterId}/exercices#${ref.exerciseId}` : `/chapitres/${ref.chapterId}/pratique`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-zinc-50">
                  {isCorrect(a) ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" /> : <XCircle className="h-4 w-4 shrink-0 text-rose-500" />}
                  <span className="flex-1 truncate text-[13px] text-zinc-700">{ref.exerciseTitle}</span>
                  <span className="text-[11px] text-zinc-400">{a.tries} essai{a.tries > 1 ? 's' : ''} · {fmtDate(a.at)}</span>
                </Link>
              )
            })}
          </Card>

          <SectionTitle>Historique de révision</SectionTitle>
          <Card className="p-4 text-[13px]">
            {Object.keys(state.revisions).length === 0 ? <span className="text-zinc-500">Aucune session marquée comme révisée dans le centre de révision.</span> : (
              <ul className="space-y-1">{chapters.filter((c) => state.revisions[c.id]).map((c) => <li key={c.id} className="flex justify-between"><span className="text-zinc-700">Ch. {c.number} · {c.short}</span><span className="text-zinc-500">{fmtDate(state.revisions[c.id])}</span></li>)}</ul>
            )}
          </Card>
        </section>
      </div>
    </>
  )
}
