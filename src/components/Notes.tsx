import { AlertTriangle, BookMarked, Brain, KeyRound, Scale, Sigma, Target } from 'lucide-react'
import { useState } from 'react'
import type { Formula, NoteItem, SummarySection } from '../data/types'
import { inline, Rich, Tex } from './Rich'
import { PriorityBadge } from './ui'

const KIND = {
  def: { icon: BookMarked, label: 'Définition', cls: 'border-l-accent-500 bg-accent-50/50', tag: 'text-accent-700' },
  key: { icon: KeyRound, label: 'À retenir', cls: 'border-l-zinc-900 bg-white', tag: 'text-zinc-900' },
  warn: { icon: AlertTriangle, label: 'NB · piège', cls: 'border-l-rose-500 bg-rose-50/50', tag: 'text-rose-700' },
  memo: { icon: Brain, label: 'Mémo', cls: 'border-l-amber-400 bg-amber-50/40', tag: 'text-amber-700' },
  compare: { icon: Scale, label: 'Comparaison', cls: 'border-l-sky-400 bg-white', tag: 'text-sky-700' },
}

export function NoteCard({ item }: { item: NoteItem }) {
  const k = KIND[item.kind]
  const Icon = k.icon
  return (
    <div className={`rounded-xl border-2 border-ink border-l-[6px] px-3.5 py-2.5 ${k.cls}`}>
      <div className={`mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide ${k.tag}`}>
        <Icon className="h-3.5 w-3.5" /> {k.label}{item.title ? <span className="normal-case tracking-normal text-zinc-800"> — {item.title}</span> : null}
      </div>
      {item.text && <Rich text={item.text} className="text-[14px] text-zinc-700" />}
      {item.table && (
        <div className="mt-2 overflow-x-auto rounded-lg nb-flat bg-white">
          <table className="w-full text-[13px]">
            <thead className="bg-zinc-50 text-zinc-500">
              <tr>{item.table.head.map((h, i) => <th key={i} className="px-3 py-1.5 text-left font-medium">{inline(h)}</th>)}</tr>
            </thead>
            <tbody>
              {item.table.rows.map((r, i) => (
                <tr key={i} className="border-t border-zinc-100">
                  {r.map((c, j) => <td key={j} className={`px-3 py-1.5 align-top ${j === 0 ? 'font-medium text-zinc-800' : 'text-zinc-700'}`}>{inline(c)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export function SummaryBlock({ s, defaultOpen = true }: { s: SummarySection; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className="paper nb p-4 sm:p-5">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-3 text-left">
        <h3 className="flex-1 text-[16px] font-semibold text-accent-700 underline decoration-accent-200 decoration-2 underline-offset-4">{s.title}</h3>
        <PriorityBadge p={s.priority} />
        <span className="text-[12px] text-zinc-400">{open ? 'Replier' : 'Déplier'}</span>
      </button>
      {open && <div className="fade-in mt-3 grid gap-2.5">{s.items.map((it, i) => <NoteCard key={i} item={it} />)}</div>}
    </section>
  )
}

export function FormulaCard({ f, confuse }: { f: Formula; confuse?: Formula }) {
  const [more, setMore] = useState(false)
  return (
    <div id={f.id} className="paper scroll-mt-24 nb p-4">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Sigma className="h-4 w-4 text-accent-600" />
        <h4 className="flex-1 text-[14.5px] font-semibold text-zinc-900">{f.name}</h4>
        <PriorityBadge p={f.priority} />
      </div>
      <div className="my-2 rounded-xl border-2 border-ink bg-lime-soft shadow-[var(--shadow-nb-sm)] px-4 py-2 text-center">
        <Tex tex={f.latex} display />
      </div>
      <div className="grid gap-x-6 gap-y-2 text-[13px] sm:grid-cols-2">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-400">Symboles</div>
          <ul className="mt-0.5 space-y-0.5">
            {f.symbols.map(([s, m], i) => (
              <li key={i} className="flex gap-2"><span className="min-w-12 text-zinc-900"><Tex tex={s} /></span><span className="text-zinc-600">{inline(m)}</span></li>
            ))}
          </ul>
        </div>
        <div className="space-y-1.5">
          <div><span className="text-[11px] font-semibold uppercase tracking-wide text-zinc-400">Quand · </span><span className="text-zinc-700">{inline(f.when)}</span></div>
          <div className="flex gap-1.5"><Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" /><span className="text-zinc-700"><span className="font-medium">Indices dans l’énoncé : </span>{inline(f.clues)}</span></div>
        </div>
      </div>
      <button type="button" onClick={() => setMore((m) => !m)} className="mt-2 text-[12px] font-medium text-accent-600 hover:underline">
        {more ? 'Masquer les détails' : 'Conditions, exemple et erreurs'}
      </button>
      {more && (
        <div className="fade-in mt-2 grid gap-2 text-[13px]">
          <div><span className="font-medium text-zinc-500">Conditions : </span>{inline(f.conditions)}</div>
          <div className="rounded-md bg-zinc-50 px-3 py-2"><span className="font-medium text-zinc-500">Mini-exemple : </span>{inline(f.example)}</div>
          {f.mistakes.length > 0 && <div className="text-rose-800"><span className="font-medium">Erreurs fréquentes : </span>{f.mistakes.map((m, i) => <span key={i}>{inline(m)}{i < f.mistakes.length - 1 ? ' · ' : ''}</span>)}</div>}
          {confuse && (
            <div className="rounded-md border border-dashed border-sky-300 bg-sky-50/50 px-3 py-2">
              <span className="font-medium text-sky-800">Ne pas confondre avec « {confuse.name} » : </span>
              <Tex tex={confuse.latex} /> <span className="text-sky-900/80">— {inline(confuse.when)}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
