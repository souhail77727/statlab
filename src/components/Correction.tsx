import { AlertTriangle, PenLine } from 'lucide-react'
import type { Correction } from '../data/types'
import { CalcPanel } from './Calc'
import { inline, Rich } from './Rich'

const STEPS: { key: keyof Correction; label: string }[] = [
  { key: 'asked', label: 'Que demande la question ?' },
  { key: 'recognize', label: 'Comment reconnaître la méthode ?' },
  { key: 'formula', label: 'Formule' },
  { key: 'substitution', label: 'Application numérique' },
  { key: 'steps', label: 'Calcul pas à pas' },
  { key: 'result', label: 'Résultat final' },
]

export function CorrectionView({ c }: { c: Correction }) {
  return (
    <div className="fade-in space-y-3">
      <ol className="space-y-2.5">
        {STEPS.map(({ key, label }, i) => {
          const v = c[key]
          if (!v || v === '—' || (Array.isArray(v) && v.length === 0)) return null
          return (
            <li key={key} className="grid grid-cols-[24px_1fr] gap-x-3">
              <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100 text-[11px] font-semibold text-zinc-600">{i + 1}</span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-400">{label}</div>
                {key === 'steps' && Array.isArray(v) ? (
                  <ul className="mt-1 space-y-1 text-[14px] text-zinc-700">
                    {v.map((s, j) => (
                      <li key={j} className="flex gap-2"><span className="text-zinc-300">→</span><span>{inline(s)}</span></li>
                    ))}
                  </ul>
                ) : (
                  <div className={`mt-0.5 text-[14px] ${key === 'result' ? 'font-semibold text-zinc-900' : 'text-zinc-700'}`}>{inline(String(v))}</div>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      <div className="rounded-xl border-2 border-ink bg-lime-soft shadow-[var(--shadow-nb-sm)] p-3.5">
        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-zinc-900">
          <PenLine className="h-3.5 w-3.5" /> 7 · Réponse à écrire sur la copie
        </div>
        <Rich text={c.exam} className="text-[14px] text-zinc-800" />
      </div>

      {c.calc && <CalcPanel guide={c.calc} />}

      {c.mistakes.length > 0 && (
        <div className="rounded-lg bg-rose-50/60 p-3 border-2 border-ink ring-rose-100">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-rose-700">
            <AlertTriangle className="h-3.5 w-3.5" /> Erreurs qui coûtent des points
          </div>
          <ul className="space-y-0.5 text-[13px] text-rose-900/80">
            {c.mistakes.map((m, i) => <li key={i}>• {inline(m)}</li>)}
          </ul>
        </div>
      )}
    </div>
  )
}
