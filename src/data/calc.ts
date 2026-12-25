import type { CalcGuide } from './types'

/**
 * SHARP EL-W506T — facts used across the app.
 *
 * Reliable (WriteView series, printed on the keyboard): MODE, 2ndF, ALPHA, DATA (shared with M+ in STAT mode),
 * (x,y) separator, a/b fraction key, √, x², y^x, nCr, CHANGE, =.
 *
 * NOT hard-coded: the exact menu numbers used to recall statistical variables (x̄, sx, σx, n, Σx, Σx², r, a, b).
 * Sharp's own guide says key operations "may differ according to the model". The student's notes use
 * "ALPHA 8 …" sequences; the app asks the student to calibrate them once (Calculator page) and then
 * shows the calibrated sequence everywhere a `stat:<var>` key appears.
 */

export interface StatVar {
  id: string
  label: string
  latex: string
  meaning: string
  /** expected value on the calibration data set (Ch2 Ex1 of the professor) */
  expected1?: string
  expected2?: string
}

export const STAT_VARS: StatVar[] = [
  { id: 'n', label: 'n', latex: 'n', meaning: 'nombre de données saisies', expected1: '10' },
  { id: 'xbar', label: 'x̄', latex: '\\bar{x}', meaning: 'moyenne', expected1: '20' },
  { id: 'sx', label: 'sx', latex: 's_x', meaning: 'écart-type corrigé (diviseur n − 1)', expected1: '1,632993…' },
  { id: 'sigx', label: 'σx', latex: '\\sigma_x', meaning: 'écart-type population (diviseur n)', expected1: '1,549193…' },
  { id: 'sumx', label: 'Σx', latex: '\\Sigma x', meaning: 'somme des valeurs', expected1: '200' },
  { id: 'sumx2', label: 'Σx²', latex: '\\Sigma x^2', meaning: 'somme des carrés', expected1: '4024' },
  { id: 'r', label: 'r', latex: 'r', meaning: 'coefficient de corrélation (mode LINE)', expected2: '0,984…' },
  { id: 'a', label: 'a (Sharp)', latex: 'a', meaning: 'constante de y = a + bx (mode LINE) — c’est le b du cours', expected2: '5,4' },
  { id: 'b', label: 'b (Sharp)', latex: 'b', meaning: 'pente de y = a + bx (mode LINE) — c’est le a du cours', expected2: '2,2' },
]

export const CALIBRATION_DATA_1 = [18, 20, 19, 21, 20, 22, 19, 18, 23, 20]
export const CALIBRATION_DATA_2 = { x: [1, 2, 3, 4, 5], y: [8, 10, 11, 14, 17] }

/** Reusable guides */
export const guideStatEntry = (values: string, extra?: string): CalcGuide => ({
  title: 'Saisir une série en mode STAT',
  mode: 'STAT — une variable (SD) : MODE puis 1 puis 0',
  steps: [
    { keys: ['MODE', '1', '0'], note: 'Entre en mode statistique à une variable. Les anciennes données sont effacées.' },
    { keys: ['valeur', 'DATA'], note: `Répète pour chaque valeur : ${values}. DATA = touche M+ en mode STAT ; l’écran affiche le rang de la donnée.` },
    ...(extra ? [{ keys: [] as string[], note: extra }] : []),
  ],
  expected: 'Le compteur de données doit finir sur n.',
  interpretation: 'Si n est faux, une valeur a été oubliée ou doublée : recommence MODE 1 0.',
})

export const guideRecall = (vars: string[], expected: string, interpretation: string): CalcGuide => ({
  title: 'Lire les résultats statistiques',
  mode: 'STAT (les données doivent déjà être saisies)',
  steps: vars.map((v) => ({ keys: [`stat:${v}`, '='], note: STAT_VARS.find((s) => s.id === v)?.meaning })),
  expected,
  interpretation,
})
