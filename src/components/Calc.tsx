import { Calculator, TriangleAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import { STAT_VARS } from '../data/calc'
import type { CalcGuide } from '../data/types'
import { useProgress } from '../store/progress'
import { Collapsible } from './ui'

const FN = new Set(['2ndF', 'nCr', 'CHANGE'])
const ALPHA = new Set(['ALPHA'])
const WORDS = new Set(['valeur', 'x', 'y'])

function Keycap({ k }: { k: string }) {
  if (WORDS.has(k)) return <span className="px-0.5 text-[12px] italic text-zinc-500">{k}</span>
  const cls = FN.has(k) ? 'kbd kbd-fn' : ALPHA.has(k) ? 'kbd kbd-alpha' : 'kbd'
  return <span className={cls}>{k}</span>
}

/** Renders `stat:<var>` from the student's calibration, or a dashed "to calibrate" key. */
export function StatKey({ v }: { v: string }) {
  const { state } = useProgress()
  const meta = STAT_VARS.find((s) => s.id === v)
  const seq = state.calibration[v]?.trim()
  if (!seq) {
    return (
      <Link to="/calculatrice" title="Séquence non calibrée : clique pour la renseigner" className="kbd kbd-todo gap-1 hover:bg-rose-100">
        {meta?.label ?? v} · à calibrer
      </Link>
    )
  }
  return (
    <span className="inline-flex items-center gap-1" title={`${meta?.label} (ta calibration)`}>
      {seq.split(/\s+/).map((k, i) => <Keycap key={i} k={k} />)}
      <span className="text-[11px] text-zinc-400">→ {meta?.label}</span>
    </span>
  )
}

export function Keys({ keys }: { keys: string[] }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      {keys.map((k, i) => (k.startsWith('stat:') ? <StatKey key={i} v={k.slice(5)} /> : <Keycap key={i} k={k} />))}
    </span>
  )
}

export function CalcPanel({ guide, defaultOpen = false }: { guide: CalcGuide; defaultOpen?: boolean }) {
  const usesStat = guide.steps.some((s) => s.keys.some((k) => k.startsWith('stat:')))
  return (
    <Collapsible tone="calc" defaultOpen={defaultOpen} icon={<Calculator className="h-4 w-4 text-amber-600" />} title={<span>CALCULATRICE — SHARP EL-W506T{guide.title ? <span className="font-normal text-zinc-500"> · {guide.title}</span> : null}</span>}>
      <div className="space-y-3 text-[13px]">
        <div><span className="font-medium text-zinc-500">Mode : </span><span className="text-zinc-800">{guide.mode}</span></div>
        <ol className="space-y-2">
          {guide.steps.map((s, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-[11px] font-semibold text-amber-800">{i + 1}</span>
              <div className="space-y-1">
                {s.keys.length > 0 && <Keys keys={s.keys} />}
                {s.note && <div className="text-zinc-500">{s.note}</div>}
              </div>
            </li>
          ))}
        </ol>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-md bg-white px-3 py-2 border-2 border-ink ring-zinc-200"><div className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">Écran attendu</div><div className="font-mono text-zinc-800">{guide.expected}</div></div>
          <div className="rounded-md bg-white px-3 py-2 border-2 border-ink ring-zinc-200"><div className="text-[11px] font-medium uppercase tracking-wide text-zinc-400">Interprétation</div><div className="text-zinc-700">{guide.interpretation}</div></div>
        </div>
        {usesStat && (
          <p className="flex gap-1.5 text-[12px] text-zinc-500">
            <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
            Les touches de rappel statistique viennent de ta calibration (page Calculatrice). Sharp indique que les numéros de menu peuvent varier selon le modèle : StatLab ne les invente pas.
          </p>
        )}
      </div>
    </Collapsible>
  )
}
