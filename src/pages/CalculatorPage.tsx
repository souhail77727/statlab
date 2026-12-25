import { AlertTriangle, CheckCircle2, ExternalLink, Info } from 'lucide-react'
import { useState } from 'react'
import { CalcPanel, Keys } from '../components/Calc'
import { Tex } from '../components/Rich'
import { Badge, Button, Card, PageHeader, SectionTitle } from '../components/ui'
import { CALIBRATION_DATA_1, CALIBRATION_DATA_2, STAT_VARS, guideStatEntry } from '../data/calc'
import type { CalcGuide } from '../data/types'
import { useProgress } from '../store/progress'

const ALLOWED = /^[A-Za-z0-9()+\-−=.,→ ]*$/

const GUIDES: CalcGuide[] = [
  {
    title: 'Revenir au mode calcul normal',
    mode: 'NORMAL : MODE puis 0',
    steps: [{ keys: ['MODE', '0'], note: 'À faire avant tout calcul de formule (IC, statistique de test). Les données STAT sont effacées en changeant de mode.' }],
    expected: 'Écran vide, pas d’indicateur STAT.',
    interpretation: 'Tu peux taper une formule complète, par ex. 20 + 2,262 × 1,633 ÷ √10.',
  },
  guideStatEntry('18, 20, 19, 21, 20, 22, 19, 18, 23, 20', 'Pour une valeur répétée k fois, l’écran WriteView accepte souvent « valeur (x,y) k DATA » : vérifie que n vaut bien la somme des effectifs.'),
  {
    title: 'Régression linéaire (deux variables)',
    mode: 'STAT LINE : MODE puis 1 puis 1',
    steps: [
      { keys: ['MODE', '1', '1'], note: 'Mode statistique à deux variables, modèle y = a + bx.' },
      { keys: ['x', '(x,y)', 'y', 'DATA'], note: 'Pour chaque couple : x, touche (x,y) (virgule de couple), y, puis DATA.' },
      { keys: ['stat:r', '='], note: 'Coefficient de corrélation.' },
      { keys: ['stat:a', '='], note: 'Constante (ordonnée à l’origine) de la Sharp.' },
      { keys: ['stat:b', '='], note: 'Pente de la Sharp.' },
    ],
    expected: 'Données 1..5 / 8,10,11,14,17 : r ≈ 0,984 ; a = 5,4 ; b = 2,2.',
    interpretation: 'ATTENTION : la Sharp écrit y = a + bx. Le cours écrit Y = aX + b. Donc pente du cours = b de la Sharp, constante du cours = a de la Sharp.',
  },
  {
    title: 'Combinaisons C(N, n)',
    mode: 'NORMAL',
    steps: [{ keys: ['5', '2ndF', 'nCr', '2', '='], note: 'nCr est la fonction secondaire (jaune) : 2ndF puis la touche marquée nCr.' }],
    expected: '10',
    interpretation: 'Nombre d’échantillons sans remise (ordre sans importance) de taille 2 parmi 5.',
  },
  {
    title: 'Racine et puissance',
    mode: 'NORMAL',
    steps: [
      { keys: ['√', '1', '0', '='], note: 'Racine carrée : la touche √ s’écrit avant le nombre (WriteView).' },
      { keys: ['1', '.', '6', '3', '3', 'x²', '='], note: 'Carré.' },
      { keys: ['CHANGE'], note: 'Bascule résultat fraction / décimal si l’écran affiche une fraction ou une racine exacte.' },
    ],
    expected: '√10 = 3,16227766… ; 1,633² = 2,666689',
    interpretation: 'Si l’écran affiche « √10 » sous forme exacte, appuie sur CHANGE pour la valeur décimale.',
  },
]

export function CalculatorPage() {
  const { state, setCalibration } = useProgress()
  const [draft, setDraft] = useState<Record<string, string>>(() => ({ ...state.calibration }))
  const [saved, setSaved] = useState(false)
  const calibrated = STAT_VARS.filter((v) => state.calibration[v.id]?.trim()).length

  const save = () => {
    STAT_VARS.forEach((v) => setCalibration(v.id, (draft[v.id] ?? '').trim()))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <>
      <PageHeader eyebrow="Calculatrice" title="SHARP EL-W506T — guide et calibration" description="Les séquences de base (modes, saisie, nCr, racines) viennent de la notice Sharp de la série WriteView. Les numéros de menu de rappel des statistiques varient selon les versions : StatLab ne les invente pas, tu les vérifies une fois sur TA calculatrice." />

      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <section>
          <SectionTitle sub="Clique sur un bloc pour voir la séquence complète">Opérations de base</SectionTitle>
          <div className="space-y-2.5">{GUIDES.map((g, i) => <CalcPanel key={i} guide={g} defaultOpen={i === 1} />)}</div>

          <Card className="mt-5 p-4">
            <div className="mb-2 flex items-center gap-2 text-[13px] font-semibold text-zinc-800"><AlertTriangle className="h-4 w-4 text-amber-500" /> À savoir pour l’examen</div>
            <ul className="space-y-1.5 text-[13.5px] text-zinc-700">
              <li>• <b>sx</b> (diviseur <Tex tex="n-1" />) sert aux estimations et intervalles ; <b>σx</b> (diviseur <Tex tex="n" />) sert quand la population entière est connue (chapitre 1).</li>
              <li>• Les quantiles <Tex tex="Z" />, <Tex tex="t" /> et <Tex tex="\chi^2" /> ne sont <b>pas</b> calculés par la EL-W506T : lis-les dans les tables du cours.</li>
              <li>• Changer de mode efface les données STAT : note x̄ et s avant de passer en NORMAL.</li>
              <li>• Écris toujours au moins 3 ou 4 décimales intermédiaires, arrondis seulement le résultat final.</li>
            </ul>
          </Card>

          <Card className="mt-5 p-4 text-[13px] text-zinc-600">
            <div className="mb-1.5 font-semibold text-zinc-800">Sources consultées</div>
            <ul className="space-y-1">
              <li><a className="inline-flex items-center gap-1 text-accent-600 hover:underline" href="https://cgi.global.sharp/contents/calculator/support/guidebook/documents/scientific_calculator_operation_guide.pdf" target="_blank" rel="noreferrer">Sharp — Scientific calculator operation guide (série WriteView) <ExternalLink className="h-3 w-3" /></a></li>
              <li><a className="inline-flex items-center gap-1 text-accent-600 hover:underline" href="https://libble.eu/sharp-w531tg/online-manual-947195/?page=0047" target="_blank" rel="noreferrer">Notice EL-W531TG (même famille), section statistiques <ExternalLink className="h-3 w-3" /></a></li>
              <li><a className="inline-flex items-center gap-1 text-accent-600 hover:underline" href="https://secure.sharp.eu/cps/rde/xbcr/documents/documents/om/30_cal/el506w-546w_om_es.pdf" target="_blank" rel="noreferrer">Notice EL-506W / 546W (Sharp Europe) <ExternalLink className="h-3 w-3" /></a></li>
            </ul>
            <p className="mt-2 text-[12px] text-zinc-500">Aucune notice spécifique « EL-W506T » n’a été trouvée en ligne ; ces notices couvrent la même famille de touches.</p>
          </Card>
        </section>

        <section>
          <SectionTitle sub={`${calibrated}/${STAT_VARS.length} variables calibrées`} right={calibrated === STAT_VARS.length ? <Badge tone="green"><CheckCircle2 className="h-3 w-3" /> Complet</Badge> : null}>Calibration (une seule fois)</SectionTitle>
          <Card className="p-4">
            <ol className="mb-4 space-y-2 text-[13.5px] text-zinc-700">
              <li><b>1.</b> Saisis la série de test en mode SD : <span className="font-mono text-[12.5px]">{CALIBRATION_DATA_1.join(' ; ')}</span></li>
              <li><b>2.</b> Cherche dans le menu ALPHA / rappel statistique la touche qui affiche chaque valeur attendue.</li>
              <li><b>3.</b> Écris la séquence ici, touches séparées par des espaces (ex. de tes notes : <span className="font-mono">ALPHA 8 5 2</span> pour r).</li>
              <li><b>4.</b> Pour r, a, b : mode LINE avec X = {CALIBRATION_DATA_2.x.join(',')} et Y = {CALIBRATION_DATA_2.y.join(',')}.</li>
            </ol>
            <div className="space-y-2.5">
              {STAT_VARS.map((v) => {
                const val = draft[v.id] ?? ''
                const bad = !ALLOWED.test(val)
                return (
                  <div key={v.id} className="nb-sm p-2.5">
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium text-zinc-800"><Tex tex={v.latex} /> <span className="font-normal text-zinc-500">— {v.meaning}</span></span>
                      <span className="whitespace-nowrap text-[12px] text-zinc-400">attendu : <span className="font-mono text-zinc-700">{v.expected1 ?? v.expected2}</span></span>
                    </div>
                    <input value={val} onChange={(e) => setDraft((d) => ({ ...d, [v.id]: e.target.value }))} placeholder="ex. ALPHA 8 1" className={`h-8 w-full rounded-lg border-2 px-2.5 font-mono text-[13px] outline-none focus:ring-2 ${bad ? 'border-coral focus:ring-coral-soft' : 'border-ink focus:ring-accent-200'}`} />
                    {val.trim() && !bad && <div className="mt-1.5"><Keys keys={val.trim().split(/\s+/)} /></div>}
                    {bad && <div className="mt-1 text-[12px] text-rose-600">Utilise seulement des noms de touches et des chiffres séparés par des espaces.</div>}
                  </div>
                )
              })}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Button variant="primary" onClick={save} disabled={STAT_VARS.some((v) => !ALLOWED.test(draft[v.id] ?? ''))}>Enregistrer la calibration</Button>
              {saved && <span className="flex items-center gap-1 text-[13px] text-emerald-600"><CheckCircle2 className="h-4 w-4" /> Enregistré</span>}
            </div>
            <p className="mt-3 flex gap-1.5 text-[12px] text-zinc-500"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> Une fois enregistrées, ces séquences remplacent les touches pointillées « à calibrer » dans toutes les corrections.</p>
          </Card>
        </section>
      </div>
    </>
  )
}
