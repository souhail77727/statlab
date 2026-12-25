import { ChevronDown } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Priority } from '../data/types'

export function Card({ children, className = '', id, hover = false }: { children: ReactNode; className?: string; id?: string; hover?: boolean }) {
  return (
    <div id={id} className={`nb ${hover ? 'nb-hover' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function SectionTitle({ children, sub, right }: { children: ReactNode; sub?: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-4 mt-1 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
      <div>
        <h2 className="text-[19px] font-bold text-ink">{children}</h2>
        {sub && <p className="mt-0.5 text-[13px] text-zinc-500">{sub}</p>}
      </div>
      {right}
    </div>
  )
}

export function PageHeader({ eyebrow, title, description, right }: { eyebrow?: string; title: ReactNode; description?: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-3xl">
        {eyebrow && <div className="mb-2 inline-flex rounded-full border-2 border-ink bg-lime px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">{eyebrow}</div>}
        <h1 className="text-[34px] font-bold leading-tight text-ink">{title}</h1>
        {description && <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-600">{description}</p>}
      </div>
      {right}
    </div>
  )
}

const PRIORITY: Record<Priority, { label: string; cls: string; title: string }> = {
  A: { label: 'Essentiel', cls: 'bg-coral text-white', title: 'Directement nécessaire pour résoudre les exercices du prof' },
  B: { label: 'Utile', cls: 'bg-sun text-ink', title: 'Aide à comprendre l’essentiel' },
  C: { label: 'Secondaire', cls: 'bg-zinc-100 text-zinc-600', title: 'Faible priorité pour l’examen' },
}

export function PriorityBadge({ p }: { p: Priority }) {
  const x = PRIORITY[p]
  return (
    <span title={x.title} className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border-2 border-ink px-2 py-px text-[11px] font-bold ${x.cls}`}>
      {p} · {x.label}
    </span>
  )
}

export function Badge({ children, tone = 'zinc', className = '' }: { children: ReactNode; tone?: 'zinc' | 'accent' | 'green' | 'red' | 'amber' | 'blue'; className?: string }) {
  const tones = {
    zinc: 'bg-white text-zinc-700',
    accent: 'bg-accent-100 text-accent-700',
    green: 'bg-teal-soft text-emerald-800',
    red: 'bg-coral-soft text-rose-700',
    amber: 'bg-sun-soft text-amber-800',
    blue: 'bg-sky-100 text-sky-800',
  }
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md border-[1.5px] border-ink px-1.5 py-px text-[11px] font-semibold ${tones[tone]} ${className}`}>{children}</span>
}

type BtnProps = { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'lime'; size?: 'sm' | 'md'; disabled?: boolean; className?: string; type?: 'button' | 'submit'; title?: string }

const btnCls = (variant: BtnProps['variant'] = 'secondary', size: BtnProps['size'] = 'md') => {
  const v = {
    primary: 'bg-ink text-white border-2 border-ink shadow-[var(--shadow-nb-sm)] hover:bg-zinc-800',
    lime: 'bg-lime text-ink border-2 border-ink shadow-[var(--shadow-nb-sm)] hover:brightness-95',
    secondary: 'bg-white text-ink border-2 border-ink shadow-[var(--shadow-nb-sm)] hover:bg-lime-soft',
    ghost: 'text-zinc-700 border-2 border-transparent hover:border-ink hover:bg-white',
    danger: 'bg-coral text-white border-2 border-ink shadow-[var(--shadow-nb-sm)] hover:brightness-95',
  }[variant]
  const s = size === 'sm' ? 'h-8 px-3 text-[13px]' : 'h-10 px-4 text-sm'
  return `nb-press inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${v} ${s}`
}

export function Button({ children, onClick, variant, size, disabled, className = '', type = 'button', title }: BtnProps) {
  return (
    <button type={type} title={title} onClick={onClick} disabled={disabled} className={`${btnCls(variant, size)} ${className}`}>
      {children}
    </button>
  )
}

export function ButtonLink({ to, children, variant, size, className = '' }: { to: string; children: ReactNode } & Pick<BtnProps, 'variant' | 'size' | 'className'>) {
  return (
    <Link to={to} className={`${btnCls(variant, size)} ${className}`}>
      {children}
    </Link>
  )
}

export function ProgressBar({ value, className = '', tone = 'accent' }: { value: number; className?: string; tone?: 'accent' | 'green' | 'teal' }) {
  const fill = tone === 'green' ? 'bg-teal' : tone === 'teal' ? 'bg-teal stripes' : 'bg-accent-500'
  return (
    <div className={`h-3 w-full overflow-hidden rounded-full border-2 border-ink bg-white ${className}`}>
      <div className={`h-full rounded-full transition-all duration-500 ${fill}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

export function Ring({ value, size = 88, stroke = 10, label }: { value: number; size?: number; stroke?: number; label?: ReactNode }) {
  const r = (size - stroke) / 2 - 3
  const c = 2 * Math.PI * r
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="#fff" stroke="#121212" strokeWidth={stroke + 4} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#fff" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-accent-500)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} style={{ transition: 'stroke-dashoffset .6s ease' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{label ?? <span className="text-lg font-bold">{value}%</span>}</div>
    </div>
  )
}

export function Collapsible({ title, children, defaultOpen = false, icon, tone = 'plain', right }: { title: ReactNode; children: ReactNode; defaultOpen?: boolean; icon?: ReactNode; tone?: 'plain' | 'calc' | 'hint'; right?: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen)
  const tones = { plain: 'bg-white', calc: 'bg-sun-soft', hint: 'bg-accent-50' }
  return (
    <div className={`nb-sm ${tones[tone]}`}>
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-[13px] font-semibold text-ink">
        {icon}
        <span className="flex-1">{title}</span>
        {right}
        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-white transition-transform ${open ? 'rotate-180' : ''}`}><ChevronDown className="h-3.5 w-3.5" /></span>
      </button>
      {open && <div className="fade-in rounded-b-[10px] border-t-2 border-ink bg-white/60 px-3.5 py-3">{children}</div>}
    </div>
  )
}

const STAT_TONES = ['bg-sun-soft', 'bg-accent-100', 'bg-teal-soft', 'bg-coral-soft']

export function Stat({ label, value, sub, icon, tone = 0 }: { label: string; value: ReactNode; sub?: ReactNode; icon?: ReactNode; tone?: number }) {
  return (
    <div className={`nb-sm p-4 ${STAT_TONES[tone % STAT_TONES.length]}`}>
      <div className="flex items-start gap-3">
        {icon && <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-white text-ink">{icon}</span>}
        <div className="min-w-0">
          <div className="font-display text-[26px] font-bold leading-none text-ink">{value}</div>
          <div className="mt-1 text-[12.5px] font-medium text-zinc-700">{label}</div>
          {sub && <div className="text-[11.5px] text-zinc-500">{sub}</div>}
        </div>
      </div>
    </div>
  )
}

/** Two-step button: first click arms it, second click confirms. Auto-disarms after 4 s. */
export function ConfirmButton({ children, confirmLabel, onConfirm, variant = 'secondary', size = 'sm' }: { children: ReactNode; confirmLabel: ReactNode; onConfirm: () => void } & Pick<BtnProps, 'variant' | 'size'>) {
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!armed) return
    const t = setTimeout(() => setArmed(false), 4000)
    return () => clearTimeout(t)
  }, [armed])
  return armed ? (
    <span className="inline-flex items-center gap-1.5">
      <Button variant="danger" size={size} onClick={() => { setArmed(false); onConfirm() }}>{confirmLabel}</Button>
      <Button variant="ghost" size={size} onClick={() => setArmed(false)}>Annuler</Button>
    </span>
  ) : (
    <Button variant={variant} size={size} onClick={() => setArmed(true)}>{children}</Button>
  )
}
