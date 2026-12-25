import { ArrowRight, ArrowUpRight, BookOpen, Calculator, CheckCircle2, Clock, FileText, Library, Scale, Shuffle, Sparkles, Target, Timer, TrendingUp, Zap, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink, Card, ProgressBar, SectionTitle } from '../components/ui'
import { chapters, getChapter, profExercises } from '../data'
import { chapterStats, fmtDate, globalStats, recommendations, TABS, weakConcepts } from '../lib/stats'
import { useProgress, type ProgressState } from '../store/progress'

const PATTERNS = [
  { label: 'IC d’une moyenne (Z ou Student)', count: 4, chapter: 'ch2' },
  { label: 'Calcul de x̄ et s (n − 1)', count: 5, chapter: 'ch2' },
  { label: 'Démarche de test (H0 → décision)', count: 3, chapter: 'ch3' },
  { label: 'Lecture SPSS (Levene, p-value)', count: 2, chapter: 'ch3' },
  { label: 'Distribution d’échantillonnage', count: 1, chapter: 'ch1' },
]

const CH_ART: Record<string, { icon: LucideIcon; blob: string }> = {
  ch1: { icon: Shuffle, blob: 'var(--color-lime)' },
  ch2: { icon: Target, blob: 'var(--color-lilac)' },
  ch3: { icon: Scale, blob: 'var(--color-teal)' },
  ch4: { icon: TrendingUp, blob: 'var(--color-coral)' },
}

const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

/** Days of the current week (Mon→Sun) with at least one recorded activity. */
function weekActivity(s: ProgressState) {
  const now = new Date()
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7))
  const stamps = [...s.activity.map((a) => a.at), ...Object.values(s.attempts).map((a) => a.at)]
  const active = DAYS.map((_, i) => {
    const start = monday.getTime() + i * 86_400_000
    return stamps.some((t) => t >= start && t < start + 86_400_000)
  })
  return { active, today: (now.getDay() + 6) % 7, count: active.filter(Boolean).length }
}

type Filter = 'all' | 'todo' | 'doing' | 'done'

export function Dashboard() {
  const { state } = useProgress()
  const g = globalStats(state)
  const current = getChapter(state.currentChapter) ?? chapters[0]
  const cs = chapterStats(state, current.id)
  const nextTab = TABS.find((t) => !(state.tabsVisited[current.id] ?? []).includes(t)) ?? 'exercices'
  const recs = recommendations(state)
  const weak = weakConcepts(state).slice(0, 4)
  const week = weekActivity(state)
  const [filter, setFilter] = useState<Filter>('all')
  const hour = new Date().getHours()
  const CurIcon = CH_ART[current.id]?.icon ?? BookOpen

  const listed = chapters.filter((c) => {
    const st = chapterStats(state, c.id)
    if (filter === 'done') return st.completed
    if (filter === 'doing') return !st.completed && st.pct > 0
    if (filter === 'todo') return !st.completed && st.pct === 0
    return true
  })

  return (
    <>
      {/* ── greeting + stat chips ── */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-6">
        <div>
          <h1 className="text-[40px] font-bold leading-[1.05] text-ink">{hour < 18 ? 'Bonjour' : 'Bonsoir'} !</h1>
          <p className="mt-2 text-[15px] text-zinc-600">Tu es à <b className="text-ink">{g.overall}%</b> de ta préparation à l’examen. <Zap className="inline h-4 w-4 fill-sun text-amber-500" /></p>
        </div>
        <div className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:grid-cols-4">
          {[
            { v: `${g.correct}`, l: 'Réussies', icon: CheckCircle2, cls: 'bg-sun-soft' },
            { v: `${g.completedChapters}/${chapters.length}`, l: 'Chapitres', icon: BookOpen, cls: 'bg-accent-100' },
            { v: `${g.profDone}/${g.profTotal}`, l: 'Exos du prof', icon: FileText, cls: 'bg-sun-soft' },
            { v: `${state.exams.length}`, l: 'Examens blancs', icon: Timer, cls: 'bg-accent-100' },
          ].map(({ v, l, icon: Icon, cls }) => (
            <div key={l} className={`nb-sm flex min-w-[124px] items-center gap-2.5 px-3 py-2.5 ${cls}`}>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-ink bg-white"><Icon className="h-4 w-4" /></span>
              <div className="leading-tight"><div className="font-display text-[20px] font-bold text-ink">{v}</div><div className="text-[11.5px] text-zinc-600">{l}</div></div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
        {/* ── left column ── */}
        <div className="min-w-0 space-y-8">
          <section>
            <SectionTitle>Continuer à apprendre</SectionTitle>
            <div className="nb flex flex-col overflow-hidden sm:flex-row">
              <div className="relative flex h-36 shrink-0 items-center justify-center sm:h-auto sm:w-44">
                <div className="absolute inset-0 border-b-2 border-ink bg-lime sm:border-b-0 sm:border-r-2" style={{ borderRadius: '0 0 60% 0 / 0 0 40% 0' }} />
                <div className="relative flex h-20 w-20 rotate-[-6deg] items-center justify-center rounded-2xl border-2 border-ink bg-white shadow-[var(--shadow-nb)]">
                  <CurIcon className="h-10 w-10 text-accent-600" strokeWidth={2.2} />
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-3 p-5 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-zinc-600"><BookOpen className="h-3.5 w-3.5 text-accent-600" /> Chapitre {current.number}</div>
                  <div className="mt-0.5 font-display text-[22px] font-bold leading-tight text-ink">{current.title}</div>
                  <div className="mt-2 text-[12px] text-zinc-500"><b className="text-ink">{cs.pct}%</b> terminé · {cs.correct}/{cs.total} questions</div>
                  <ProgressBar value={cs.pct} className="mt-1.5 max-w-xs" />
                </div>
                <ButtonLink to={`/chapitres/${current.id}/${nextTab}`} variant="primary">Reprendre <ArrowRight className="h-4 w-4" /></ButtonLink>
              </div>
            </div>
          </section>

          <section>
            <SectionTitle right={
              <div className="flex flex-wrap justify-end gap-1 text-[12.5px]">
                {([['all', 'Tous'], ['todo', 'À commencer'], ['doing', 'En cours'], ['done', 'Terminés']] as [Filter, string][]).map(([f, l]) => (
                  <button key={f} onClick={() => setFilter(f)} className={`rounded-full border-2 px-2.5 py-0.5 font-semibold ${filter === f ? 'border-ink bg-ink text-white' : 'border-transparent text-zinc-600 hover:border-ink'}`}>{l}</button>
                ))}
              </div>
            }>Mes chapitres</SectionTitle>
            {listed.length === 0 && <div className="nb-sm p-5 text-[13.5px] text-zinc-500">Aucun chapitre dans cette catégorie pour l’instant.</div>}
            <div className="grid gap-4 sm:grid-cols-2">
              {listed.map((c) => {
                const st = chapterStats(state, c.id)
                const art = CH_ART[c.id]
                const Icon = art?.icon ?? BookOpen
                const nEx = profExercises.filter((e) => e.chapterId === c.id).length
                return (
                  <Link key={c.id} to={`/chapitres/${c.id}`} className="nb nb-hover blob-corner flex min-h-[140px] flex-col p-4" style={{ ['--blob' as string]: art?.blob }}>
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold text-zinc-600"><BookOpen className="h-3.5 w-3.5 text-accent-600" /> Chapitre {c.number}</div>
                    <div className="mt-1 max-w-[68%] font-display text-[17px] font-bold leading-snug text-ink">{c.title}</div>
                    <div className="mt-auto flex items-center gap-2 pt-3 text-[12px] text-zinc-600">
                      <span className={`rounded-md border-[1.5px] border-ink px-1.5 py-px font-semibold ${st.completed ? 'bg-teal-soft' : st.pct > 0 ? 'bg-sun-soft' : 'bg-white'}`}>{st.completed ? 'Terminé' : st.pct > 0 ? `${st.pct}%` : 'À commencer'}</span>
                      <span>· {nEx} exo{nEx > 1 ? 's' : ''} du prof</span>
                    </div>
                    <span className="!absolute bottom-5 right-5 flex h-14 w-14 rotate-6 items-center justify-center rounded-2xl border-2 border-ink bg-white shadow-[var(--shadow-nb-sm)]"><Icon className="h-7 w-7 text-ink" strokeWidth={2.2} /></span>
                  </Link>
                )
              })}
            </div>
            <Link to="/chapitres" className="nb-sm nb-press mt-4 flex items-center justify-center gap-1.5 py-2.5 text-[13.5px] font-semibold text-ink hover:bg-lime-soft">Voir tous les chapitres <ArrowUpRight className="h-4 w-4" /></Link>
          </section>

          <section>
            <SectionTitle sub="Fréquence observée dans les exercices fournis — une observation, pas une prédiction de l’examen">Ce que ton prof teste le plus</SectionTitle>
            <Card className="overflow-hidden">
              {PATTERNS.map((p, i) => (
                <Link key={p.label} to={`/chapitres/${p.chapter}/exercices`} className={`flex items-center gap-3 px-4 py-3 hover:bg-lime-soft ${i ? 'border-t-2 border-ink/10' : ''}`}>
                  <Target className="h-4 w-4 shrink-0 text-accent-600" />
                  <span className="flex-1 text-[13.5px] font-medium text-ink">{p.label}</span>
                  <div className="flex gap-1">{Array.from({ length: 5 }).map((_, k) => <span key={k} className={`h-3 w-3 rounded-[4px] border-[1.5px] border-ink ${k < p.count ? 'bg-accent-500' : 'bg-white'}`} />)}</div>
                  <span className="hidden w-20 text-right text-[12px] text-zinc-500 sm:block">{p.count} exercice{p.count > 1 ? 's' : ''}</span>
                </Link>
              ))}
            </Card>
          </section>
        </div>

        {/* ── right column ── */}
        <div className="min-w-0 space-y-8">
          <section className="lg:pt-10">
            <div className="nb p-5 lg:rotate-[-2.5deg]">
              <div className="flex items-start justify-between gap-3">
                <div className="font-display text-[24px] font-bold leading-tight text-ink">{week.count > 0 ? <>{week.count} jour{week.count > 1 ? 's' : ''} actif{week.count > 1 ? 's' : ''}<br />cette semaine</> : <>Lance ta série<br />aujourd’hui !</>}</div>
                <div className="flex items-center gap-1 font-display text-[28px] font-bold text-ink" title="Questions réussies"><Zap className="h-7 w-7 fill-lime text-ink" />{g.correct}</div>
              </div>
              <div className="mt-4 flex justify-between gap-1">
                {DAYS.map((d, i) => (
                  <span key={i} title={week.active[i] ? 'Actif ce jour-là' : 'Pas d’activité'} className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink text-[13px] font-bold ${week.active[i] ? 'bg-lime' : 'bg-white'} ${i === week.today ? 'ring-2 ring-accent-500 ring-offset-2' : ''}`}>
                    {week.active[i] ? <Zap className="h-4 w-4 fill-ink" /> : d}
                  </span>
                ))}
              </div>
              <div className="mt-5 space-y-3">
                {chapters.map((c) => {
                  const st = chapterStats(state, c.id)
                  return (
                    <Link key={c.id} to={`/chapitres/${c.id}`} className="grid grid-cols-[1fr_1.3fr_auto] items-center gap-3 text-[13px]">
                      <span className="truncate font-semibold text-ink">{c.short}</span>
                      <ProgressBar value={st.pct} tone="teal" />
                      <span className="w-12 text-right text-[11.5px] font-semibold text-zinc-500">{st.correct}/{st.total}</span>
                    </Link>
                  )
                })}
              </div>
              <Link to="/progression" className="mt-4 inline-flex items-center gap-1 pt-1 text-[13px] font-semibold text-ink underline decoration-2 underline-offset-4">Voir le détail <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          </section>

          <Link to="/examen" className="nb nb-hover relative block overflow-hidden !bg-accent-500 p-5 text-white">
            <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full border-2 border-white/30" />
            <div className="absolute right-6 top-16 h-14 w-14 rounded-full border-2 border-white/20" />
            <div className="relative font-display text-[24px] font-bold leading-tight">Examen blanc<br />chronométré</div>
            <p className="relative mt-1 max-w-[260px] text-[12.5px] text-white/85">Exercices authentiques du prof, timer, note sur 20 et corrections complètes.</p>
            <div className="relative mt-3 flex flex-wrap gap-1.5">
              {['Exos du prof', '5–20 questions', 'Note /20'].map((t) => <span key={t} className="rounded-full border-[1.5px] border-white/60 px-2 py-0.5 text-[11px]">{t}</span>)}
            </div>
            <span className="relative mt-4 inline-flex h-9 items-center gap-1.5 rounded-full border-2 border-ink bg-white px-4 text-[13px] font-semibold text-ink">Commencer <ArrowRight className="h-4 w-4" /></span>
          </Link>

          <section>
            <SectionTitle>Suggestions de révision</SectionTitle>
            <div className="space-y-2.5">
              {recs.length === 0 && <div className="nb-sm p-4 text-[13px] text-zinc-500">Commence le chapitre 1 : les suggestions apparaîtront selon tes réponses.</div>}
              {recs.map((r) => (
                <Link key={r.label} to={r.link} className="nb-sm nb-press flex items-start gap-3 px-4 py-3 hover:bg-lime-soft">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-sun"><Sparkles className="h-3.5 w-3.5" /></span>
                  <div className="flex-1"><div className="text-[13.5px] font-semibold text-ink">{r.label}</div><div className="text-[12px] text-zinc-500">{r.detail}</div></div>
                  <ArrowRight className="mt-1 h-4 w-4 text-zinc-400" />
                </Link>
              ))}
            </div>
          </section>

          {weak.length > 0 && (
            <section>
              <SectionTitle>Concepts fragiles</SectionTitle>
              <Card className="p-2">
                {weak.map((w) => (
                  <Link key={w.id} to={`/chapitres/${w.chapterId}/comprendre#${w.id}`} className="flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] hover:bg-coral-soft">
                    <span className="font-medium text-ink">{w.title}</span><span className="font-semibold text-rose-600">{w.wrong} ✗ · {w.right} ✓</span>
                  </Link>
                ))}
              </Card>
            </section>
          )}

          <section>
            <SectionTitle>Activité récente</SectionTitle>
            <Card className="p-2">
              {state.activity.length === 0 && <div className="p-3 text-[13px] text-zinc-500">Aucune activité pour l’instant.</div>}
              {state.activity.slice(0, 6).map((a, i) => (
                <Link key={i} to={a.link} className="flex items-center gap-3 rounded-lg px-2.5 py-2 hover:bg-accent-50">
                  <Clock className="h-3.5 w-3.5 text-accent-600" />
                  <span className="flex-1 truncate text-[13px] text-ink">{a.label}</span>
                  <span className="text-[11px] text-zinc-500">{fmtDate(a.at)}</span>
                </Link>
              ))}
            </Card>
          </section>

          <section>
            <SectionTitle>Accès rapide</SectionTitle>
            <div className="grid grid-cols-2 gap-3">
              {[
                { to: '/revision', label: 'Révision', icon: Library, cls: 'bg-lime' },
                { to: '/examen', label: 'Examen blanc', icon: Timer, cls: 'bg-accent-100' },
                { to: '/calculatrice', label: 'Calculatrice', icon: Calculator, cls: 'bg-teal-soft' },
                { to: '/progression', label: 'Progression', icon: TrendingUp, cls: 'bg-coral-soft' },
              ].map(({ to, label, icon: Icon, cls }) => (
                <Link key={to} to={to} className={`nb-sm nb-press flex items-center gap-2 px-3 py-3 text-[13px] font-semibold text-ink ${cls}`}>
                  <Icon className="h-4 w-4" /> {label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
