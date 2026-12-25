import { BarChart3, BookOpen, Calculator, ChevronDown, LayoutDashboard, Library, Menu, Sigma, Timer, X } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { chapters } from '../data'
import { chapterStats, globalStats } from '../lib/stats'
import { useProgress } from '../store/progress'

const NAV = [
  { to: '/', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/chapitres', label: 'Chapitres', icon: BookOpen },
  { to: '/revision', label: 'Révision', icon: Library },
  { to: '/examen', label: 'Examen blanc', icon: Timer },
  { to: '/calculatrice', label: 'Calculatrice', icon: Calculator },
  { to: '/progression', label: 'Progression', icon: BarChart3 },
]

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-white">
      <span className="flex h-8 w-8 items-center justify-center rounded-[10px] border-2 border-white bg-lime text-ink"><Sigma className="h-[18px] w-[18px]" strokeWidth={2.75} /></span>
      <span className="font-display text-[22px] font-bold tracking-tight">statlab</span>
    </Link>
  )
}

function ChapterMenu() {
  const { state } = useProgress()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-white/25 px-3.5 text-[13px] font-semibold text-white hover:border-white/60">
        Ch. 1–4 <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="nb fade-in absolute right-0 top-12 z-50 w-72 overflow-hidden !rounded-2xl">
          <div className="border-b-2 border-ink bg-lime px-4 py-2 text-[12px] font-bold uppercase tracking-wider text-ink">Aller au chapitre</div>
          {chapters.map((c) => {
            const st = chapterStats(state, c.id)
            return (
              <Link key={c.id} to={`/chapitres/${c.id}`} className="flex items-center gap-3 border-b border-zinc-200 px-4 py-2.5 last:border-0 hover:bg-accent-50">
                <span className={`flex h-7 w-7 items-center justify-center rounded-lg border-2 border-ink text-[12px] font-bold ${st.completed ? 'bg-teal text-white' : 'bg-white'}`}>{c.number}</span>
                <span className="flex-1 text-[13.5px] font-medium text-ink">{c.short}</span>
                <span className="text-[12px] font-semibold tabular-nums text-zinc-500">{st.pct}%</span>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const { state } = useProgress()
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />
      <div className="nb fade-in absolute inset-x-3 top-3 max-h-[calc(100vh-24px)] overflow-y-auto p-3">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="font-display text-lg font-bold">Menu</span>
          <button onClick={onClose} className="rounded-full border-2 border-ink p-1" aria-label="Fermer le menu"><X className="h-4 w-4" /></button>
        </div>
        <nav className="grid grid-cols-2 gap-2">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className={({ isActive }) => `flex items-center gap-2 rounded-xl border-2 border-ink px-3 py-2.5 text-[13.5px] font-semibold ${isActive ? 'bg-lime' : 'bg-white'}`}>
              <Icon className="h-4 w-4" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-3 px-1 text-[11px] font-bold uppercase tracking-wider text-zinc-500">Chapitres</div>
        <div className="mt-1.5 grid gap-1.5">
          {chapters.map((c) => (
            <Link key={c.id} to={`/chapitres/${c.id}`} onClick={onClose} className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 hover:bg-accent-50">
              <span className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-ink bg-white text-[11px] font-bold">{c.number}</span>
              <span className="flex-1 text-[13.5px]">{c.short}</span>
              <span className="text-[12px] text-zinc-500">{chapterStats(state, c.id).pct}%</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const { state } = useProgress()
  const g = globalStats(state)
  const loc = useLocation()

  return (
    <div className="min-h-full p-0 sm:p-3 lg:p-5">
      <div className="min-h-[calc(100vh-40px)] bg-ink sm:rounded-[30px]">
        <header className="flex h-[72px] items-center gap-3 px-4 sm:px-6">
          <Logo />
          <nav className="mx-auto hidden items-center gap-1 lg:flex">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `relative flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[13.5px] font-medium transition-colors ${isActive ? 'bg-[#34343a] text-white' : 'text-zinc-400 hover:text-white'}`}>
                {({ isActive }) => (
                  <>
                    <Icon className="h-4 w-4" /> <span className="hidden xl:inline">{label}</span><span className="xl:hidden">{label.split(' ')[0]}</span>
                    {isActive && <span className="absolute -bottom-[17px] left-1/2 h-3 w-5 -translate-x-1/2 bg-cream [clip-path:polygon(50%_0,100%_100%,0_100%)]" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <div className="hidden lg:block"><ChapterMenu /></div>
            <Link to="/progression" className="flex items-center gap-2 rounded-full bg-[#2a2a2f] py-1 pl-1 pr-3 text-white hover:bg-[#34343a]" title="Préparation globale">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-accent-500 text-[11px] font-bold">{g.overall}%</span>
              <span className="hidden text-left leading-tight sm:block lg:hidden xl:block"><span className="block text-[12.5px] font-semibold">Préparation</span><span className="block text-[11px] text-zinc-400">{g.correct}/{g.total} réussies</span></span>
            </Link>
            <button onClick={() => setOpen(true)} className="rounded-full border-2 border-white/30 p-2 text-white lg:hidden" aria-label="Ouvrir le menu"><Menu className="h-5 w-5" /></button>
          </div>
        </header>

        <div className="min-h-[calc(100vh-40px-72px)] rounded-t-[26px] bg-cream sm:mx-2 sm:mb-2 sm:rounded-[26px]">
          <main key={loc.pathname.split('/').slice(0, 3).join('/')} className="fade-in mx-auto max-w-[1160px] px-4 py-8 sm:px-8 lg:py-10">{children}</main>
        </div>
      </div>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </div>
  )
}
