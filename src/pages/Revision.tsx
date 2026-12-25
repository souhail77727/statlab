import { Check, RotateCcw, Search, Shuffle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FormulaCard, NoteCard, SummaryBlock } from '../components/Notes'
import { inline, Rich, Tex } from '../components/Rich'
import { Badge, Button, Card, PageHeader } from '../components/ui'
import { chapters } from '../data'
import type { Priority } from '../data/types'
import { fmtDate } from '../lib/stats'
import { useProgress } from '../store/progress'

type View = 'fiches' | 'formules' | 'erreurs' | 'cartes'

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

interface Flashcard { id: string; chapterId: string; front: string; back: string; latex?: string }

const FLASHCARDS: Flashcard[] = chapters.flatMap((c) => [
  ...c.formulas.map((f) => ({ id: `fc-${f.id}`, chapterId: c.id, front: `Formule : ${f.name}`, back: f.when, latex: f.latex })),
  ...c.summary.flatMap((s) => s.items.filter((i) => i.kind === 'def' && i.title).map((i, k) => ({ id: `fc-${c.id}-${s.title}-${k}`, chapterId: c.id, front: `Définition : ${i.title}`, back: i.text }))),
])

export function Revision() {
  const [params, setParams] = useSearchParams()
  const chap = params.get('chapitre') ?? 'all'
  const [view, setView] = useState<View>('fiches')
  const [q, setQ] = useState('')
  const [prio, setPrio] = useState<Priority | 'all'>('all')
  const { state, markRevision } = useProgress()

  const chs = chapters.filter((c) => chap === 'all' || c.id === chap)
  const nq = norm(q.trim())
  const match = (...txt: string[]) => !nq || txt.some((t) => norm(t).includes(nq))

  const mistakes = useMemo(
    () => chapters.flatMap((c) => [
      ...c.concepts.flatMap((k) => k.misconceptions.map((m) => ({ c, src: k.title, text: m }))),
      ...c.formulas.flatMap((f) => f.mistakes.map((m) => ({ c, src: f.name, text: m }))),
    ]),
    [],
  )

  return (
    <>
      <PageHeader
        eyebrow="Centre de révision"
        title="Tout le cours, sur une seule page"
        description="Résumés, formules, pièges et cartes de révision de tous les chapitres. Filtre, cherche, puis marque ta session comme révisée."
        right={
          <Button variant="primary" size="sm" onClick={() => chs.forEach((c) => markRevision(c.id))}>
            <Check className="h-4 w-4" /> Marquer {chap === 'all' ? 'tout' : 'ce chapitre'} comme révisé
          </Button>
        }
      />

      <div className="sticky top-0 z-20 -mx-1 mb-5 space-y-3 bg-cream/95 px-1 py-2 backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher : variance, Student, Levene, χ²…" className="h-9 w-full rounded-xl border-2 border-ink bg-white pl-9 pr-3 text-sm outline-none focus:ring-4 focus:ring-accent-200" />
          </div>
          <select value={chap} onChange={(e) => setParams(e.target.value === 'all' ? {} : { chapitre: e.target.value })} className="h-9 rounded-xl border-2 border-ink bg-white px-2 text-sm">
            <option value="all">Tous les chapitres</option>
            {chapters.map((c) => <option key={c.id} value={c.id}>Ch. {c.number} · {c.short}</option>)}
          </select>
          <select value={prio} onChange={(e) => setPrio(e.target.value as Priority | 'all')} className="h-9 rounded-xl border-2 border-ink bg-white px-2 text-sm">
            <option value="all">Toutes priorités</option><option value="A">A · Essentiel</option><option value="B">B · Utile</option><option value="C">C · Secondaire</option>
          </select>
        </div>
        <div className="flex gap-1">
          {([['fiches', 'Résumés'], ['formules', 'Formules'], ['erreurs', 'Erreurs fréquentes'], ['cartes', 'Cartes flash']] as [View, string][]).map(([v, l]) => (
            <button key={v} onClick={() => setView(v)} className={`rounded-lg px-3 py-1.5 text-[13px] ${view === v ? 'bg-ink text-white' : 'text-zinc-600 hover:bg-zinc-200/60'}`}>{l}</button>
          ))}
        </div>
      </div>

      {view === 'fiches' && (
        <div className="space-y-8">
          {chs.map((c) => {
            const sections = c.summary
              .filter((s) => prio === 'all' || s.priority === prio)
              .map((s) => ({ ...s, items: s.items.filter((i) => match(s.title, i.title ?? '', i.text, ...(i.table?.rows.flat() ?? []))) }))
              .filter((s) => s.items.length)
            if (!sections.length) return null
            return (
              <section key={c.id}>
                <div className="mb-3 flex items-center gap-3"><h2 className="text-[18px] font-semibold text-zinc-900">Ch. {c.number} · {c.title}</h2>{state.revisions[c.id] && <Badge tone="green">révisé {fmtDate(state.revisions[c.id])}</Badge>}</div>
                <div className="space-y-3">{sections.map((s, i) => (nq ? <div key={i} className="grid gap-2">{s.items.map((it, j) => <NoteCard key={j} item={it} />)}</div> : <SummaryBlock key={i} s={s} />))}</div>
              </section>
            )
          })}
        </div>
      )}

      {view === 'formules' && (
        <div className="space-y-8">
          {chs.map((c) => {
            const fs = c.formulas.filter((f) => (prio === 'all' || f.priority === prio) && match(f.name, f.when, f.clues, f.latex, f.conditions))
            if (!fs.length) return null
            return (
              <section key={c.id}>
                <h2 className="mb-3 text-[18px] font-semibold text-zinc-900">Ch. {c.number} · {c.short}</h2>
                <div className="grid gap-4 xl:grid-cols-2">{fs.map((f) => <FormulaCard key={f.id} f={f} confuse={chapters.flatMap((x) => x.formulas).find((g) => g.id === f.confuseWith)} />)}</div>
              </section>
            )
          })}
        </div>
      )}

      {view === 'erreurs' && (
        <Card className="divide-y divide-zinc-100">
          {mistakes.filter((m) => (chap === 'all' || m.c.id === chap) && match(m.text, m.src)).map((m, i) => (
            <div key={i} className="flex flex-wrap items-start gap-3 px-4 py-2.5 text-[13.5px]">
              <Badge>Ch. {m.c.number}</Badge>
              <span className="min-w-40 font-medium text-zinc-500">{m.src}</span>
              <span className="flex-1 text-zinc-800">{inline(m.text)}</span>
            </div>
          ))}
        </Card>
      )}

      {view === 'cartes' && <Flashcards cards={FLASHCARDS.filter((f) => (chap === 'all' || f.chapterId === chap) && match(f.front, f.back))} />}
    </>
  )
}

function Flashcards({ cards }: { cards: Flashcard[] }) {
  const { state, setFlashcard } = useProgress()
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i))
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const deck = order.filter((k) => k < cards.length)
  if (!cards.length) return <Card className="p-6 text-sm text-zinc-500">Aucune carte pour ce filtre.</Card>
  const card = cards[deck[i % deck.length] ?? 0]
  const known = cards.filter((c) => state.flashcardsKnown[c.id]).length
  const next = () => { setFlip(false); setI((x) => (x + 1) % deck.length) }
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-3 flex items-center justify-between text-[13px] text-zinc-500">
        <span>Carte {(i % deck.length) + 1} / {deck.length} · {known} maîtrisée(s)</span>
        <div className="flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => { setOrder(cards.map((_, k) => k).sort(() => Math.random() - 0.5)); setI(0); setFlip(false) }}><Shuffle className="h-3.5 w-3.5" /> Mélanger</Button>
          <Button size="sm" variant="ghost" onClick={() => { setI(0); setFlip(false) }}><RotateCcw className="h-3.5 w-3.5" /> Début</Button>
        </div>
      </div>
      <button onClick={() => setFlip((f) => !f)} className="paper flex min-h-[240px] w-full flex-col items-center justify-center nb p-8 text-center shadow-sm nb-hover">
        {!flip ? (
          <>
            <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">Question</div>
            <div className="mt-2 text-[18px] font-semibold text-zinc-900">{card.front}</div>
            <div className="mt-4 text-[12px] text-zinc-400">Clique pour retourner</div>
          </>
        ) : (
          <div className="fade-in w-full">
            <div className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">Réponse</div>
            {card.latex && <div className="my-3 rounded-xl border-2 border-ink bg-lime-soft shadow-[var(--shadow-nb-sm)] px-3 py-2"><Tex tex={card.latex} display /></div>}
            <Rich text={card.back} className="text-[14.5px] text-zinc-700" />
          </div>
        )}
      </button>
      <div className="mt-3 flex justify-center gap-2">
        <Button onClick={() => { setFlashcard(card.id, false); next() }}>À revoir</Button>
        <Button variant="primary" onClick={() => { setFlashcard(card.id, true); next() }}><Check className="h-4 w-4" /> Je savais</Button>
      </div>
    </div>
  )
}
