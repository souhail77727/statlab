import type { ReactNode } from 'react'
import type { VisualKind } from '../data/types'

const W = 520
const H = 170

function gauss(x: number, m = 0, s = 1) {
  return Math.exp(-((x - m) ** 2) / (2 * s * s))
}

function curvePath(f: (x: number) => number, x0: number, x1: number, sx: (x: number) => number, sy: (y: number) => number, n = 160) {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n
    d += `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`
  }
  return d
}

function Frame({ children, caption }: { children: ReactNode; caption: string }) {
  return (
    <figure className="my-3 nb-sm p-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-[560px]" role="img" aria-label={caption}>{children}</svg>
      <figcaption className="mt-1 text-[12px] text-zinc-500">{caption}</figcaption>
    </figure>
  )
}

const sx = (x: number) => 40 + ((x + 4) / 8) * (W - 80)
const sy = (y: number) => H - 28 - y * (H - 50)

function NormalAlpha() {
  const z = 1.96
  const area = (a: number, b: number) => `${curvePath(gauss, a, b, sx, sy, 60)}L${sx(b)},${sy(0)}L${sx(a)},${sy(0)}Z`
  return (
    <Frame caption="Test bilatéral à 5 % : rejet de H0 dans les deux queues (α/2 = 2,5 % de chaque côté), au-delà de ±1,96.">
      <path d={area(-4, -z)} fill="#fecdd3" />
      <path d={area(z, 4)} fill="#fecdd3" />
      <path d={area(-z, z)} fill="#ede9fe" />
      <path d={curvePath(gauss, -4, 4, sx, sy)} fill="none" stroke="#5b34c9" strokeWidth={2} />
      <line x1={sx(-4)} x2={sx(4)} y1={sy(0)} y2={sy(0)} stroke="#a1a1aa" />
      {[-z, z].map((v) => <line key={v} x1={sx(v)} x2={sx(v)} y1={sy(0)} y2={sy(0.75)} stroke="#e11d48" strokeDasharray="4 3" />)}
      <text x={sx(-z)} y={H - 10} textAnchor="middle" fontSize={11} fill="#e11d48">−1,96</text>
      <text x={sx(z)} y={H - 10} textAnchor="middle" fontSize={11} fill="#e11d48">+1,96</text>
      <text x={sx(0)} y={sy(0.45)} textAnchor="middle" fontSize={12} fill="#5b34c9">non-rejet de H0 (95 %)</text>
      <text x={sx(-3.1)} y={sy(0.18)} textAnchor="middle" fontSize={11} fill="#be123c">rejet</text>
      <text x={sx(3.1)} y={sy(0.18)} textAnchor="middle" fontSize={11} fill="#be123c">rejet</text>
    </Frame>
  )
}

function StudentVsNormal() {
  const t3 = (x: number) => Math.pow(1 + (x * x) / 3, -2) // shape of t(3), scaled to peak 1
  return (
    <Frame caption="Student (orange, peu de ddl) a des queues plus épaisses que la normale (violet) : sa valeur critique est plus grande que 1,96. Quand n augmente, t se rapproche de Z.">
      <path d={curvePath(gauss, -4, 4, sx, sy)} fill="none" stroke="#5b34c9" strokeWidth={2} />
      <path d={curvePath((x) => 0.82 * t3(x), -4, 4, sx, sy)} fill="none" stroke="#ea580c" strokeWidth={2} strokeDasharray="6 3" />
      <line x1={sx(-4)} x2={sx(4)} y1={sy(0)} y2={sy(0)} stroke="#a1a1aa" />
      <text x={sx(2.2)} y={sy(0.7)} fontSize={12} fill="#5b34c9">N(0,1)</text>
      <text x={sx(2.2)} y={sy(0.55)} fontSize={12} fill="#ea580c">t(petit ddl)</text>
    </Frame>
  )
}

function Chi2() {
  const k = 3
  const f = (x: number) => (x <= 0 ? 0 : Math.pow(x, k / 2 - 1) * Math.exp(-x / 2))
  const max = f(k - 2)
  const X = (x: number) => 40 + (x / 12) * (W - 80)
  const Y = (y: number) => H - 28 - (y / max) * (H - 55)
  const crit = 7.815
  let area = `M${X(crit)},${Y(0)}`
  for (let x = crit; x <= 12; x += 0.1) area += `L${X(x)},${Y(f(x))}`
  area += `L${X(12)},${Y(0)}Z`
  let d = ''
  for (let i = 0; i <= 200; i++) { const x = 0.01 + (12 * i) / 200; d += `${i ? 'L' : 'M'}${X(x)},${Y(f(x))}` }
  return (
    <Frame caption="Loi du χ² : toujours positive et asymétrique. Le test d’indépendance rejette H0 quand le χ² calculé dépasse la valeur critique (zone rouge, α = 5 % à droite).">
      <path d={area} fill="#fecdd3" />
      <path d={d} fill="none" stroke="#5b34c9" strokeWidth={2} />
      <line x1={X(0)} x2={X(12)} y1={Y(0)} y2={Y(0)} stroke="#a1a1aa" />
      <line x1={X(crit)} x2={X(crit)} y1={Y(0)} y2={Y(max * 0.6)} stroke="#e11d48" strokeDasharray="4 3" />
      <text x={X(crit)} y={H - 10} textAnchor="middle" fontSize={11} fill="#e11d48">χ² critique</text>
      <text x={X(9.6)} y={Y(max * 0.18)} fontSize={11} fill="#be123c">rejet H0</text>
    </Frame>
  )
}

function CI() {
  const rows = [0.3, -0.5, 0.8, -0.2, 0.1, 1.9, -0.7, 0.4, -0.1, 0.6]
  return (
    <Frame caption="On répète l’étude 10 fois : chaque échantillon donne son intervalle. À 95 %, environ 95 % des intervalles contiennent la vraie valeur μ (trait vertical) — ici un seul la rate (rouge).">
      <line x1={W / 2} x2={W / 2} y1={8} y2={H - 18} stroke="#18181b" strokeWidth={1.5} />
      <text x={W / 2 + 6} y={H - 6} fontSize={11} fill="#18181b">μ (inconnu)</text>
      {rows.map((c, i) => {
        const y = 14 + i * 14
        const cx = W / 2 + c * 60
        const miss = Math.abs(c) > 1.5
        return (
          <g key={i} stroke={miss ? '#e11d48' : '#5b34c9'} strokeWidth={2}>
            <line x1={cx - 80} x2={cx + 80} y1={y} y2={y} />
            <line x1={cx - 80} x2={cx - 80} y1={y - 4} y2={y + 4} />
            <line x1={cx + 80} x2={cx + 80} y1={y - 4} y2={y + 4} />
            <circle cx={cx} cy={y} r={2.5} fill={miss ? '#e11d48' : '#5b34c9'} />
          </g>
        )
      })}
    </Frame>
  )
}

function Sampling() {
  return (
    <Frame caption="Population (paramètres μ, σ) → plusieurs échantillons de taille n → une moyenne x̄ par échantillon → la distribution des x̄ est centrée sur μ, d’écart-type σ/√n.">
      <ellipse cx={90} cy={85} rx={70} ry={55} fill="#ede9fe" stroke="#7c5cfa" />
      <text x={90} y={78} textAnchor="middle" fontSize={13} fontWeight={600} fill="#5b34c9">Population</text>
      <text x={90} y={96} textAnchor="middle" fontSize={12} fill="#5b34c9">N, μ, σ</text>
      {[30, 85, 140].map((y, i) => (
        <g key={i}>
          <line x1={162} x2={228} y1={85} y2={y} stroke="#a1a1aa" markerEnd="url(#arr)" />
          <rect x={232} y={y - 14} width={92} height={28} rx={6} fill="#fff" stroke="#d4d4d8" />
          <text x={278} y={y + 4} textAnchor="middle" fontSize={12} fill="#3f3f46">éch. {i + 1} → x̄{i + 1}</text>
          <line x1={326} x2={378} y1={y} y2={85} stroke="#a1a1aa" />
        </g>
      ))}
      <path d={curvePath((x) => gauss(x, 0, 0.8), -3, 3, (x) => 380 + ((x + 3) / 6) * 120, (y) => 120 - y * 60)} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
      <text x={440} y={140} textAnchor="middle" fontSize={11} fill="#92400e">distribution des x̄</text>
      <text x={440} y={155} textAnchor="middle" fontSize={11} fill="#92400e">E = μ ; σ/√n</text>
      <defs><marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#a1a1aa" /></marker></defs>
    </Frame>
  )
}

function Tree() {
  const box = (x: number, y: number, w: number, t: string, tone = '#fff', stroke = '#d4d4d8') => (
    <g>
      <rect x={x - w / 2} y={y - 13} width={w} height={26} rx={6} fill={tone} stroke={stroke} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fill="#27272a">{t}</text>
    </g>
  )
  return (
    <Frame caption="Arbre de décision : le type des variables (quantitative / qualitative) et le nombre de groupes déterminent le test.">
      {box(260, 18, 170, 'Quelles variables ?', '#18181b', '#18181b')}
      <text x={260} y={22} textAnchor="middle" fontSize={11} fill="#fff">Quelles variables ?</text>
      {[[80, 'quanti seule'], [210, 'quanti × quali (2 gr.)'], [345, 'quanti × quali (≥3)'], [465, 'quali × quali']].map(([x, t]) => (
        <g key={String(t)}>
          <line x1={260} x2={Number(x)} y1={31} y2={62} stroke="#a1a1aa" />
          {box(Number(x), 75, 118, String(t))}
          <line x1={Number(x)} x2={Number(x)} y1={88} y2={118} stroke="#a1a1aa" />
        </g>
      ))}
      {box(80, 131, 118, 'Z / t 1 échantillon', '#ede9fe', '#c4b5fd')}
      {box(210, 131, 118, 't indép. / apparié', '#ede9fe', '#c4b5fd')}
      {box(345, 131, 118, 'ANOVA', '#ede9fe', '#c4b5fd')}
      {box(465, 131, 110, 'χ² indépendance', '#ede9fe', '#c4b5fd')}
    </Frame>
  )
}

function Scatter() {
  const pts = [[1, 8], [2, 10], [3, 11], [4, 14], [5, 17]]
  const X = (x: number) => 60 + (x / 6) * (W - 100)
  const Y = (y: number) => H - 25 - ((y - 5) / 14) * (H - 45)
  return (
    <Frame caption="Nuage de points (heures de révision, note) et droite des moindres carrés y = 2,2x + 5,4 : r ≈ 0,98, relation positive très forte.">
      <line x1={X(0)} x2={X(6)} y1={Y(5)} y2={Y(5)} stroke="#a1a1aa" />
      <line x1={X(0)} x2={X(0)} y1={Y(5)} y2={Y(19)} stroke="#a1a1aa" />
      <line x1={X(0.5)} x2={X(5.7)} y1={Y(2.2 * 0.5 + 5.4)} y2={Y(2.2 * 5.7 + 5.4)} stroke="#e11d48" strokeWidth={1.5} />
      {pts.map(([x, y]) => <circle key={x} cx={X(x)} cy={Y(y)} r={4.5} fill="#5b34c9" />)}
      <text x={X(6)} y={Y(5) + 14} fontSize={11} fill="#71717a" textAnchor="end">X (heures)</text>
      <text x={X(0) + 6} y={Y(19) + 4} fontSize={11} fill="#71717a">Y (note)</text>
    </Frame>
  )
}

export function Visual({ kind }: { kind: VisualKind }) {
  switch (kind) {
    case 'normal-alpha': return <NormalAlpha />
    case 'student': return <StudentVsNormal />
    case 'chi2': return <Chi2 />
    case 'ci': return <CI />
    case 'sampling': return <Sampling />
    case 'decision-tree': return <Tree />
    case 'scatter': return <Scatter />
  }
}
