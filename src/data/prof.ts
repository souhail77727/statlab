import type { ProfExercise } from './types'
import { guideStatEntry } from './calc'

const r = String.raw

/**
 * Authentic material only. Statements and numbers are copied from the student's files.
 * sourceKind: 'feuille' = exercise sheets, 'ds' = the graded DS, 'cours' = worked examples inside the course slides.
 * Where the professor provided no correction, the correction is marked as written by StatLab (flags).
 */
export const profExercises: ProfExercise[] = [
  // ───────────────────────────── CHAPITRE 1 ─────────────────────────────
  {
    id: 'e-ch1-1',
    chapterId: 'ch1',
    title: 'Analyse des dépenses des clients',
    source: 'exercices bi.pdf — Exercices chapitre 1, Exercice 1',
    sourceKind: 'feuille',
    concepts: ['c1-variance', 'c1-sampling-dist', 'c1-exhaustif'],
    difficulty: 2,
    statement: r`Une plateforme de commerce électronique souhaite analyser le montant des dépenses réalisées par ses clients lors d’une commande. Pour simplifier l’étude, on considère une population mère composée de 5 clients dont les dépenses sont : 20 DT ; 22 DT ; 24 DT ; 26 DT ; 28 DT.

1. Déterminer la moyenne, la variance et l’écart-type de la population mère.
2. Former tous les échantillons de taille $n = 3$ extraits de cette population, selon un tirage exhaustif (sans remise). Calculer la moyenne de chaque échantillon.
3. Déterminer la moyenne et l’écart-type de la distribution d’échantillonnage des moyennes.
4. Vérifier que $E(\bar X)=\mu$ et $\sigma(\bar X)=\frac{\sigma}{\sqrt n}\sqrt{\frac{N-n}{N-1}}$.
5. Reprendre les mêmes questions avec un tirage non exhaustif (avec remise) et une taille d’échantillon $n = 2$.`,
    recognition: '« population mère », « former tous les échantillons », « exhaustif / non exhaustif » ⇒ distribution d’échantillonnage par énumération.',
    strategy: 'Paramètres de la population (diviseur N) → liste des échantillons (C(N,n) ou Nⁿ) → moyenne de chaque échantillon → moyenne et écart-type de la liste (diviseur = nombre d’échantillons) → comparaison avec les formules théoriques.',
    questions: [
      {
        id: 'e11-1', concept: 'c1-variance', prompt: 'Q1 — Moyenne μ de la population mère (DT).', hint: 'Somme des 5 dépenses / 5.', answer: { type: 'number', value: 24, tol: 0.001, unit: 'DT' },
        correction: { asked: 'La moyenne d’une population entièrement connue.', recognize: '« population mère » ⇒ μ, diviseur N = 5.', formula: r`$\mu=\frac{\sum x_i}{N}$`, substitution: r`$\frac{20+22+24+26+28}{5}$`, steps: ['Somme = 120', '120/5 = 24'], result: 'μ = 24 DT', exam: r`$\mu=\frac{120}{5}=24$ DT.`, mistakes: ['Notation x̄ au lieu de μ.'], calc: guideStatEntry('20, 22, 24, 26, 28', 'Lis x̄ = 24.') },
      },
      {
        id: 'e11-2', concept: 'c1-variance', prompt: 'Q1 — Variance σ² de la population mère (DT²).', hint: 'Écarts : −4, −2, 0, 2, 4.', answer: { type: 'number', value: 8, tol: 0.001, unit: 'DT²' },
        correction: { asked: 'La variance de la population.', recognize: 'Population ⇒ diviseur N.', formula: r`$\sigma^2=\frac{\sum(x_i-\mu)^2}{N}$`, substitution: r`$\frac{16+4+0+4+16}{5}$`, steps: ['Σ(xᵢ − μ)² = 40', '40/5 = 8'], result: 'σ² = 8 DT²', exam: r`$\sigma^2=\frac{40}{5}=8$ DT².`, mistakes: ['Diviser par 4.'] },
      },
      {
        id: 'e11-3', concept: 'c1-variance', prompt: 'Q1 — Écart-type σ (3 décimales).', hint: '√8.', answer: { type: 'number', value: 2.828, tol: 0.002, unit: 'DT' },
        correction: { asked: 'L’écart-type de la population.', recognize: 'Racine de la variance.', formula: r`$\sigma=\sqrt{\sigma^2}$`, substitution: r`$\sqrt8$`, steps: ['√8 = 2,828'], result: 'σ ≈ 2,828 DT', exam: r`$\sigma=\sqrt8\approx2{,}828$ DT.`, mistakes: ['Lire sx = 3,162 sur la calculatrice.'], calc: { mode: 'STAT (données saisies)', steps: [{ keys: ['stat:sigx', '='] }], expected: '2,828427125', interpretation: 'σx car c’est la population.' } },
      },
      {
        id: 'e11-4', concept: 'c1-exhaustif', prompt: 'Q2 — Nombre d’échantillons de taille 3 sans remise.', hint: 'C(5,3).', answer: { type: 'number', value: 10, tol: 0 },
        correction: {
          asked: 'Combien d’échantillons exhaustifs, et lesquels.', recognize: '« tirage exhaustif (sans remise) » ⇒ combinaisons.', formula: r`$C_N^n=\frac{N!}{n!(N-n)!}$`, substitution: r`$C_5^3=\frac{5!}{3!\,2!}$`,
          steps: ['120/(6 × 2) = 10', 'Échantillons et moyennes : (20,22,24) 22 ; (20,22,26) 22,667 ; (20,22,28) 23,333 ; (20,24,26) 23,333 ; (20,24,28) 24 ; (20,26,28) 24,667 ; (22,24,26) 24 ; (22,24,28) 24,667 ; (22,26,28) 25,333 ; (24,26,28) 26'],
          result: '10 échantillons', exam: r`Nombre d’échantillons : $C_5^3=\frac{5!}{3!(5-3)!}=10$ (tableau des 10 échantillons et de leurs moyennes).`, mistakes: ['Oublier un échantillon : liste-les dans l’ordre « lexicographique ».'],
          calc: { mode: 'NORMAL', steps: [{ keys: ['5', '2ndF', 'nCr', '3', '='] }], expected: '10', interpretation: '10 échantillons.' },
        },
      },
      {
        id: 'e11-5', concept: 'c1-sampling-dist', prompt: 'Q3 — Moyenne de la distribution d’échantillonnage (sans remise).', hint: 'Somme des 10 moyennes / 10.', answer: { type: 'number', value: 24, tol: 0.001 },
        correction: { asked: 'E(X̄).', recognize: '« moyenne de la distribution d’échantillonnage ».', formula: r`$E(\bar X)=\frac{\sum\bar x_k}{10}$`, substitution: r`$\frac{240}{10}$`, steps: ['Somme des 10 moyennes = 240', '240/10 = 24'], result: 'E(X̄) = 24 DT', exam: r`$E(\bar X)=\frac{\sum\bar x}{10}=24$ DT.`, mistakes: ['Diviser par n = 3.'] },
      },
      {
        id: 'e11-6', concept: 'c1-sampling-dist', prompt: 'Q3 — Écart-type de la distribution d’échantillonnage (sans remise, 4 décimales).', hint: 'Σ(x̄ − 24)² = 13,3333 ; diviser par 10 ; racine.', answer: { type: 'number', value: 1.1547, tol: 0.001 },
        correction: {
          asked: 'σ(X̄) calculé directement sur les 10 moyennes.', recognize: 'Liste complète ⇒ diviseur = nombre d’échantillons.', formula: r`$\sigma(\bar X)=\sqrt{\frac{\sum(\bar x_k-24)^2}{10}}$`, substitution: r`$\sqrt{\frac{13{,}3333}{10}}$`,
          steps: ['Σ(x̄ − 24)² = 13,3333', '13,3333/10 = 1,3333', '√1,3333 = 1,1547'], result: 'σ(X̄) ≈ 1,1547 DT', exam: r`$\sigma(\bar X)=\sqrt{\frac{13{,}3333}{10}}\approx1{,}1547$ DT.`, mistakes: ['Prendre sx (diviseur 9) : il faut σx.'],
          calc: guideStatEntry('les 10 moyennes (tape 68/3 avec a/b pour 22,667, etc.)', 'Lis σx (diviseur 10) : 1,154700538.'),
        },
      },
      {
        id: 'e11-7', concept: 'c1-exhaustif', prompt: 'Q4 — Vérifier la formule théorique de σ(X̄) sans remise (4 décimales).', hint: '(2,828/√3) × √(2/4).', answer: { type: 'number', value: 1.1547, tol: 0.001 },
        correction: { asked: 'Comparer avec la formule.', recognize: '« vérifier que ».', formula: r`$\sigma(\bar X)=\frac{\sigma}{\sqrt n}\sqrt{\frac{N-n}{N-1}}$`, substitution: r`$\frac{2{,}828}{\sqrt3}\sqrt{\frac{5-3}{5-1}}$`, steps: ['2,828/1,732 = 1,633', '√(2/4) = 0,7071', '1,633 × 0,7071 = 1,1547'], result: 'Identique au calcul direct ✔ ; E(X̄) = 24 = μ ✔', exam: r`$E(\bar X)=24=\mu$ ✔ et $\sigma(\bar X)=\frac{2{,}828}{\sqrt3}\sqrt{\frac{2}{4}}=1{,}1547$ : le résultat théorique est identique.`, mistakes: ['Oublier le facteur.'] },
      },
      {
        id: 'e11-8', concept: 'c1-exhaustif', prompt: 'Q5 — Nombre d’échantillons avec remise, n = 2.', hint: 'Nⁿ.', answer: { type: 'number', value: 25, tol: 0 },
        correction: { asked: 'Nombre d’échantillons non exhaustifs.', recognize: '« avec remise » ⇒ ordre compté.', formula: '$N^n$', substitution: '$5^2$', steps: ['5² = 25 ; (20,22) et (22,20) sont distincts'], result: '25 échantillons', exam: r`$R(5,2)=5^2=25$ échantillons ordonnés.`, mistakes: ['Répondre 10 ou 15.'] },
      },
      {
        id: 'e11-9', concept: 'c1-sampling-dist', prompt: 'Q5 — Écart-type de la distribution d’échantillonnage avec remise (n = 2).', hint: 'Σ(x̄ − 24)² = 100 sur 25 échantillons.', answer: { type: 'number', value: 2, tol: 0.001 },
        correction: { asked: 'σ(X̄) avec remise.', recognize: 'Formule théorique σ/√n.', formula: r`$\sigma(\bar X)=\sqrt{\frac{100}{25}}=\frac{\sigma}{\sqrt n}$`, substitution: r`$\frac{2{,}828}{\sqrt2}$`, steps: ['Direct : √(100/25) = √4 = 2', 'Théorique : 2,828/1,4142 = 2'], result: 'σ(X̄) = 2 DT ; E(X̄) = 600/25 = 24', exam: r`$E(\bar X)=\frac{600}{25}=24=\mu$ ; $\sigma(\bar X)=\sqrt{\frac{100}{25}}=2=\frac{2{,}828}{\sqrt2}$ : formules vérifiées. L’écart-type diminue quand n augmente et le tirage sans remise réduit la dispersion.`, mistakes: ['Appliquer le facteur de correction avec remise.'] },
      },
    ],
  },

  // ───────────────────────────── CHAPITRE 2 ─────────────────────────────
  {
    id: 'e-ch2-1',
    chapterId: 'ch2',
    title: 'IC d’une moyenne (petit échantillon) — temps de traitement',
    source: 'exercices bi.pdf — Exercices chapitre 2, Exercice 1',
    sourceKind: 'feuille',
    concepts: ['c2-point', 'c2-ci-mean'],
    difficulty: 2,
    statement: r`Une entreprise spécialisée dans le commerce électronique souhaite analyser le temps nécessaire pour traiter une commande client. Elle sélectionne aléatoirement 10 commandes et mesure leur temps de traitement en minutes. Les valeurs observées sont les suivantes :
18 ; 20 ; 19 ; 21 ; 20 ; 22 ; 19 ; 18 ; 23 ; 20.
On suppose que le temps de traitement des commandes suit une loi normale d’espérance $\mu$ et de variance $\sigma^2$.

1. Calculer la moyenne de l’échantillon $\bar x$.
2. Calculer l’écart-type empirique $s$.
3. Déterminer un intervalle de confiance de la moyenne $\mu$ au niveau de confiance de 95 %.`,
    recognition: 'n = 10 (< 30), σ non donné, « loi normale » ⇒ Student à 9 ddl.',
    strategy: 'x̄ et s en mode STAT → t₀,₉₇₅;₉ = 2,262 → marge → bornes → interprétation.',
    questions: [
      {
        id: 'e21-1', concept: 'c2-point', prompt: 'Q1 — Moyenne x̄ (min).', hint: 'Somme = 200.', answer: { type: 'number', value: 20, tol: 0.001 },
        correction: { asked: 'La moyenne de l’échantillon.', recognize: '« calculer la moyenne de l’échantillon ».', formula: r`$\bar x=\frac{\sum x}{n}$`, substitution: '200/10', steps: ['18+20+19+21+20+22+19+18+23+20 = 200', '200/10 = 20'], result: 'x̄ = 20 min', exam: r`$\bar x=\frac{200}{10}=20$ minutes.`, mistakes: ['Erreur d’addition : utilise le mode STAT et vérifie n = 10.'], calc: guideStatEntry('18, 20, 19, 21, 20, 22, 19, 18, 23, 20', 'Lis x̄ = 20.') },
      },
      {
        id: 'e21-2', concept: 'c2-point', prompt: 'Q2 — Écart-type empirique corrigé s (3 décimales).', hint: 'Σ(x − x̄)² = 24 ; diviseur 9.', answer: { type: 'number', value: 1.633, tol: 0.002 },
        correction: { asked: 'L’écart-type corrigé.', recognize: '« écart-type empirique » d’un échantillon ⇒ n − 1.', formula: r`$s=\sqrt{\frac{\sum(x-\bar x)^2}{n-1}}$`, substitution: r`$\sqrt{\frac{24}{9}}$`, steps: ['Carrés des écarts : 4+0+1+1+0+4+1+4+9+0 = 24', '24/9 = 2,6667', '√2,6667 = 1,633'], result: 's ≈ 1,633 min', exam: r`$s^2=\frac{24}{9}=2{,}6667$ ; $s=\sqrt{2{,}6667}\approx1{,}633$ minute.`, mistakes: ['σx = 1,549 (diviseur n).'], calc: { mode: 'STAT (données saisies)', steps: [{ keys: ['stat:sx', '='] }], expected: '1,632993162', interpretation: 'sx = écart-type corrigé.' } },
      },
      {
        id: 'e21-3', concept: 'c2-ci-mean', prompt: 'Q3 — Borne inférieure de l’IC à 95 % (2 décimales).', hint: '20 − 2,262 × 1,633/√10.', answer: { type: 'number', value: 18.83, tol: 0.01 },
        correction: {
          asked: 'IC de μ à 95 %.', recognize: 'Petit n, σ inconnu, population normale ⇒ Student n − 1 = 9 ddl.', formula: r`$\bar x\pm t_{0,975;9}\frac{s}{\sqrt n}$`, substitution: r`$20\pm2{,}262\times\frac{1{,}633}{\sqrt{10}}$`,
          steps: ['1,633/√10 = 0,5164', 'E = 2,262 × 0,5164 = 1,168', '20 − 1,168 = 18,83 ; 20 + 1,168 = 21,17'], result: 'IC₉₅ % = [18,83 ; 21,17] min',
          exam: r`Population normale, $n=10$ petit, $\sigma$ inconnu ⇒ loi de Student à 9 ddl, $t_{0,975;9}=2{,}262$. $IC_{95\%}=20\pm2{,}262\times\frac{1{,}633}{\sqrt{10}}=20\pm1{,}168=[18{,}83\,;\,21{,}17]$ min. Avec un niveau de confiance de 95 %, le temps moyen de traitement se situe entre 18,83 et 21,17 minutes.`,
          mistakes: ['Prendre 1,96.', 'ddl = 10.'],
          calc: { mode: 'NORMAL', steps: [{ keys: ['2.262', '×', '1.633', '÷', '√', '10', '='], note: 'marge d’erreur' }, { keys: ['20', '−', 'ANS', '='] }, { keys: ['20', '+', '2.262', '×', '1.633', '÷', '√', '10', '='] }], expected: '1,168 ; 18,832 ; 21,168', interpretation: 'Arrondir à 2 décimales.' },
        },
      },
    ],
  },
  {
    id: 'e-ch2-2',
    chapterId: 'ch2',
    title: 'IC d’une moyenne (grand échantillon) — montant des achats',
    source: 'exercices bi.pdf — Exercices chapitre 2, Exercice 2',
    sourceKind: 'feuille',
    concepts: ['c2-ci-mean', 'c2-fpc'],
    difficulty: 2,
    statement: r`Une plateforme de commerce électronique souhaite estimer le montant moyen des achats réalisés par ses clients pendant une semaine. Un échantillon de 36 clients donne les résultats suivants : taille de l’échantillon $n = 36$ ; moyenne des achats $\bar x = 120$ DT ; écart-type de l’échantillon $s = 18$ DT.

1. Construire un intervalle de confiance à 95 % de la moyenne des achats si la population est considérée comme infinie.
2. Si la plateforme compte exactement 500 clients et que l’échantillon est prélevé sans remise, construire le nouvel intervalle de confiance à 95 % en tenant compte du coefficient d’exhaustivité.`,
    recognition: 'n = 36 ≥ 30 ⇒ approximation normale (1,96). « exactement 500 clients », « sans remise » ⇒ coefficient d’exhaustivité.',
    strategy: 'Erreur-type s/√n → marge 1,96 × erreur-type → bornes ; puis × √((N − n)/(N − 1)).',
    questions: [
      {
        id: 'e22-1', concept: 'c2-ci-mean', prompt: 'Q1 — Borne inférieure de l’IC à 95 % (population infinie).', hint: '120 − 1,96 × 18/6.', answer: { type: 'number', value: 114.12, tol: 0.01 },
        correction: { asked: 'IC de μ, grand échantillon.', recognize: 'n ≥ 30 ⇒ Z = 1,96 avec s.', formula: r`$\bar x\pm1{,}96\frac{s}{\sqrt n}$`, substitution: r`$120\pm1{,}96\times\frac{18}{\sqrt{36}}$`, steps: ['Erreur-type = 18/6 = 3', 'E = 1,96 × 3 = 5,88', '[120 − 5,88 ; 120 + 5,88] = [114,12 ; 125,88]'], result: 'IC₉₅ % = [114,12 ; 125,88] DT', exam: r`$n=36\ge30$ : approximation normale. $IC_{95\%}=120\pm1{,}96\times\frac{18}{6}=120\pm5{,}88=[114{,}12\,;\,125{,}88]$ DT.`, mistakes: ['Utiliser Student (le cours utilise 1,96 ici).'] },
      },
      {
        id: 'e22-2', concept: 'c2-fpc', prompt: 'Q2 — Coefficient d’exhaustivité C (4 décimales).', hint: '√((500 − 36)/(500 − 1)).', answer: { type: 'number', value: 0.9643, tol: 0.0005 },
        correction: { asked: 'Le facteur de correction.', recognize: 'Population finie N = 500, sans remise.', formula: r`$C=\sqrt{\frac{N-n}{N-1}}$`, substitution: r`$\sqrt{\frac{464}{499}}$`, steps: ['464/499 = 0,92986', '√0,92986 = 0,9643'], result: 'C ≈ 0,9644 (corrigé du prof : 0,9644)', exam: r`$C=\sqrt{\frac{500-36}{500-1}}=\sqrt{\frac{464}{499}}\approx0{,}9644$.`, mistakes: ['√(464/500).'], calc: { mode: 'NORMAL', steps: [{ keys: ['√', '464', 'a/b', '499', '='] }], expected: '0,964297…', interpretation: 'Le corrigé arrondit à 0,9644 ; ta valeur 0,9643 est acceptée.' } },
      },
      {
        id: 'e22-3', concept: 'c2-fpc', prompt: 'Q2 — Borne inférieure de l’IC corrigé (2 décimales).', hint: 'E = 1,96 × 3 × 0,9644.', answer: { type: 'number', value: 114.33, tol: 0.015 },
        correction: { asked: 'IC avec population finie.', recognize: 'Erreur-type corrigée = (s/√n) × C.', formula: r`$\bar x\pm1{,}96\frac{s}{\sqrt n}C$`, substitution: r`$120\pm1{,}96\times3\times0{,}9644$`, steps: ['3 × 0,9644 = 2,893', 'E = 1,96 × 2,893 = 5,67', '[114,33 ; 125,67]'], result: 'IC₉₅ % ≈ [114,33 ; 125,67] DT', exam: r`Erreur-type corrigée $=3\times0{,}9644\approx2{,}893$ ; $E=1{,}96\times2{,}893\approx5{,}67$ ; $IC_{95\%}=[114{,}33\,;\,125{,}67]$ DT. L’intervalle est légèrement plus étroit.`, mistakes: ['Multiplier x̄ par C.'] },
      },
    ],
  },
  {
    id: 'e-ch2-3',
    chapterId: 'ch2',
    title: 'Estimation ponctuelle et IC — dépenses quotidiennes',
    source: 'exercices bi.pdf — Exercices chapitre 2, Exercice 3',
    sourceKind: 'feuille',
    concepts: ['c2-point', 'c2-ci-mean'],
    difficulty: 2,
    statement: r`Une entreprise souhaite analyser le montant des dépenses quotidiennes de ses clients sur une plateforme de vente en ligne. Une enquête est réalisée auprès de 64 clients. Les résultats statistiques de l’échantillon sont : $n = 64$ ; $\sum x = 3200$ ; $\sum x^2 = 163\,400$. Les dépenses sont exprimées en dinars tunisiens (DT).

1. Donner une estimation ponctuelle de la dépense moyenne des clients.
2. Donner une estimation ponctuelle sans biais de la variance des dépenses et de l’écart-type.
3. Estimer par intervalle de confiance au niveau de 90 % la dépense moyenne de la population.`,
    recognition: 'Données agrégées Σx, Σx² ⇒ formule développée ; « sans biais » ⇒ n − 1 ; n = 64 ⇒ Z ; 90 % ⇒ 1,645.',
    strategy: 'x̄ = Σx/n → s² = [Σx² − (Σx)²/n]/(n − 1) → s → 50 ± 1,645 × s/8.',
    questions: [
      {
        id: 'e23-1', concept: 'c2-point', prompt: 'Q1 — Estimation ponctuelle de la dépense moyenne (DT).', hint: '3200/64.', answer: { type: 'number', value: 50, tol: 0.001 },
        correction: { asked: 'Estimation ponctuelle de μ.', recognize: 'Une seule valeur.', formula: r`$\bar x=\frac{\sum x}{n}$`, substitution: '3200/64', steps: ['3200/64 = 50'], result: '50 DT', exam: r`$\hat\mu=\bar x=\frac{3200}{64}=50$ DT.`, mistakes: [] },
      },
      {
        id: 'e23-2', concept: 'c2-point', prompt: 'Q2 — Variance sans biais s² (3 décimales).', hint: '[163 400 − 3200²/64]/63.', answer: { type: 'number', value: 53.968, tol: 0.005 },
        correction: {
          asked: 'Variance corrigée depuis Σx et Σx².', recognize: '« sans biais » + données agrégées.', formula: r`$s^2=\frac{\sum x^2-\frac{(\sum x)^2}{n}}{n-1}$`, substitution: r`$\frac{163400-\frac{3200^2}{64}}{63}$`,
          steps: ['3200² = 10 240 000 ; /64 = 160 000', '163 400 − 160 000 = 3 400', '3 400/63 = 53,968'], result: 's² ≈ 53,97 DT²', exam: r`$s^2=\frac{163400-3200^2/64}{63}=\frac{3400}{63}\approx53{,}97$ DT².`, mistakes: ['(Σx)² confondu avec Σx².'],
          calc: { mode: 'NORMAL', steps: [{ keys: ['(', '163400', '−', '3200', 'x²', '÷', '64', ')', '÷', '63', '='] }], expected: '53,96825397', interpretation: 'Variance en DT².' },
        },
      },
      {
        id: 'e23-3', concept: 'c2-point', prompt: 'Q2 — Écart-type s (3 décimales).', hint: '√53,968.', answer: { type: 'number', value: 7.346, tol: 0.002 },
        correction: { asked: 'L’écart-type estimé.', recognize: 'Racine de s².', formula: r`$s=\sqrt{s^2}$`, substitution: r`$\sqrt{53{,}968}$`, steps: ['√53,968 = 7,346'], result: 's ≈ 7,35 DT', exam: r`$s=\sqrt{53{,}968}\approx7{,}346$ DT.`, mistakes: ['Oublier l’unité (DT, pas DT²).'], calc: { mode: 'NORMAL', steps: [{ keys: ['√', 'ANS', '='] }], expected: '7,346308…', interpretation: 'ANS reprend le résultat précédent.' } },
      },
      {
        id: 'e23-4', concept: 'c2-ci-mean', prompt: 'Q3 — Borne inférieure de l’IC à 90 % (2 décimales).', hint: '50 − 1,645 × 7,346/8.', answer: { type: 'number', value: 48.49, tol: 0.01 },
        correction: { asked: 'IC à 90 %.', recognize: 'n = 64 ≥ 30 ⇒ Z ; 90 % ⇒ z = 1,645.', formula: r`$\bar x\pm z_{0,95}\frac{s}{\sqrt n}$`, substitution: r`$50\pm1{,}645\times\frac{7{,}346}{8}$`, steps: ['7,346/8 = 0,918', 'E = 1,645 × 0,918 = 1,51', '[48,49 ; 51,51]'], result: 'IC₉₀ % = [48,49 ; 51,51] DT', exam: r`$IC_{90\%}=50\pm1{,}645\times\frac{7{,}346}{8}=50\pm1{,}51=[48{,}49\,;\,51{,}51]$ DT. Avec un niveau de confiance de 90 %, la dépense quotidienne moyenne est comprise entre 48,49 et 51,51 DT.`, mistakes: ['Prendre 1,96 (c’est 95 %).'] },
      },
    ],
  },
  {
    id: 'e-ch2-4',
    chapterId: 'ch2',
    title: 'Analyse du montant des ventes',
    source: 'exercice statistique.pdf — Problématique, Exercice 1',
    sourceKind: 'feuille',
    concepts: ['c2-point', 'c2-ci-mean'],
    difficulty: 1,
    statement: r`Une entreprise commerciale souhaite analyser le montant des achats effectués par ses clients. Un échantillon aléatoire de 10 clients a été sélectionné. Les montants des achats (en dinars) sont :
42 ; 45 ; 48 ; 50 ; 52 ; 55 ; 57 ; 60 ; 63 ; 68

1. Calculer la moyenne et l’écart-type corrigé de cet échantillon.
2. Estimer la variance de la population dont cet échantillon est extrait.
3. Donner un intervalle de confiance de la moyenne de la population au risque de 5 %.`,
    recognition: '« écart-type corrigé » ⇒ n − 1 ; n = 10 et σ inconnu ⇒ Student 9 ddl ; « risque de 5 % » = confiance 95 %.',
    strategy: 'Mode STAT → x̄ = 54, s = 8,19 → s² = 67,11 → 54 ± 2,262 × 8,19/√10.',
    questions: [
      {
        id: 'e24-1', concept: 'c2-point', prompt: 'Q1 — Moyenne (DT).', hint: 'Somme = 540.', answer: { type: 'number', value: 54, tol: 0.001 },
        correction: { asked: 'La moyenne.', recognize: 'Données brutes.', formula: r`$\bar x=\frac{\sum x_i}{n}$`, substitution: '540/10', steps: ['Somme = 540', '540/10 = 54'], result: 'x̄ = 54 DT', exam: r`$\bar x=\frac{540}{10}=54$ DT.`, mistakes: [], calc: guideStatEntry('42, 45, 48, 50, 52, 55, 57, 60, 63, 68') },
      },
      {
        id: 'e24-2', concept: 'c2-point', prompt: 'Q1 — Écart-type corrigé s (2 décimales).', hint: 'Σ(x − 54)² = 604 ; /9 ; racine.', answer: { type: 'number', value: 8.19, tol: 0.01 },
        correction: { asked: 'L’écart-type corrigé.', recognize: '« corrigé » ⇒ n − 1.', formula: r`$s=\sqrt{\frac{\sum(x_i-\bar x)^2}{n-1}}$`, substitution: r`$\sqrt{\frac{604}{9}}$`, steps: ['Carrés : 144, 81, 36, 16, 4, 1, 9, 36, 81, 196 ⇒ 604', '604/9 = 67,11', '√67,11 = 8,19'], result: 's ≈ 8,19 DT', exam: r`$S^2=\frac{604}{9}=67{,}11$ DT² ; $S=\sqrt{67{,}11}\approx8{,}19$ DT.`, mistakes: ['σx = 7,77.'], calc: { mode: 'STAT', steps: [{ keys: ['stat:sx', '='] }], expected: '8,192137…', interpretation: 'Écart-type corrigé.' } },
      },
      {
        id: 'e24-3', concept: 'c2-point', prompt: 'Q2 — Variance estimée de la population (DT², 2 décimales).', hint: 'C’est s².', answer: { type: 'number', value: 67.11, tol: 0.01 },
        correction: { asked: 'Estimation de σ².', recognize: 'Estimateur sans biais = s².', formula: r`$\hat\sigma^2=s^2$`, substitution: '604/9', steps: ['67,11'], result: '67,11 DT²', exam: r`La variance de la population est estimée par $S^2=\frac{604}{9}\approx67{,}11$ DT².`, mistakes: ['Donner 60,4 (diviseur n).'] },
      },
      {
        id: 'e24-4', concept: 'c2-ci-mean', prompt: 'Q3 — Borne supérieure de l’IC à 95 % (2 décimales).', hint: '54 + 2,262 × 8,19/√10.', answer: { type: 'number', value: 59.86, tol: 0.015 },
        correction: { asked: 'IC au risque de 5 %.', recognize: 'Petit n, σ inconnu ⇒ Student 9 ddl, t = 2,262.', formula: r`$\bar x\pm t\frac{S}{\sqrt n}$`, substitution: r`$54\pm2{,}262\times\frac{8{,}19}{\sqrt{10}}$`, steps: ['8,19/3,162 = 2,590', 'E = 2,262 × 2,590 = 5,86', '[48,14 ; 59,86]'], result: 'IC₉₅ % = [48,14 ; 59,86] DT', exam: r`$n=10$ petit et variance inconnue ⇒ Student, $ddl=9$, $t=2{,}262$. $IC_{95\%}=54\pm2{,}262\times\frac{8{,}19}{\sqrt{10}}=54\pm5{,}86=[48{,}14\,;\,59{,}86]$ DT.`, mistakes: ['Loi normale Z.'] },
      },
    ],
  },
  {
    id: 'e-ch2-c1', chapterId: 'ch2', title: 'Cas pratique 1 : le panier moyen (σ connu)', source: 'Chapitre 2.pdf — Cas pratique 1', sourceKind: 'cours', concepts: ['c2-ci-mean'], difficulty: 1,
    statement: r`Moyenne observée $\bar x = 52$ D | $\sigma = 10$ D | $n = 100$ | Confiance = 95 % ($Z = 1{,}96$). Estimer le panier moyen réel de la population par intervalle de confiance.`,
    recognition: 'σ connu ⇒ loi normale.', strategy: 'Erreur standard σ/√n → marge → intervalle.',
    questions: [{
      id: 'ec21-1', concept: 'c2-ci-mean', prompt: 'Borne inférieure de l’IC à 95 %.', hint: '52 − 1,96 × 10/10.', answer: { type: 'number', value: 50.04, tol: 0.005 },
      correction: { asked: 'IC avec σ connu.', recognize: 'σ = 10 donné.', formula: r`$\bar x\pm U_{\alpha/2}\frac{\sigma}{\sqrt n}$`, substitution: r`$52\pm1{,}96\times\frac{10}{\sqrt{100}}$`, steps: ['Erreur standard = 1', 'E = 1,96', '[50,04 ; 53,96]'], result: '[50,04 ; 53,96] D', exam: r`$IC_{95\%}=52\pm1{,}96\times1=[50{,}04\,;\,53{,}96]$ D : le panier moyen réel est estimé entre 50,04 D et 53,96 D avec 95 % de confiance.`, mistakes: [] },
    }],
  },
  {
    id: 'e-ch2-c2', chapterId: 'ch2', title: 'Cas pratique 2 : le petit échantillon', source: 'Chapitre 2.pdf — Cas pratique 2', sourceKind: 'cours', concepts: ['c2-ci-mean'], difficulty: 1,
    statement: r`$n = 25$ | $\bar x = 50$ | $S = 10$ | Confiance = 95 %. Construire l’intervalle de confiance de la moyenne.`,
    recognition: 'n < 30, S (empirique) ⇒ Student 24 ddl.', strategy: 't₀,₉₇₅;₂₄ = 2,064 → E → bornes.',
    questions: [{
      id: 'ec22-1', concept: 'c2-ci-mean', prompt: 'Marge d’erreur E (3 décimales).', hint: '2,064 × 10/5.', answer: { type: 'number', value: 4.128, tol: 0.002 },
      correction: { asked: 'Marge d’erreur, Student.', recognize: 'n = 25.', formula: r`$E=t_{n-1;0,975}\frac{S}{\sqrt n}$`, substitution: r`$2{,}064\times\frac{10}{\sqrt{25}}$`, steps: ['10/5 = 2', '2,064 × 2 = 4,128', 'IC = [45,87 ; 54,13]'], result: 'E = 4,128 ; IC = [45,87 ; 54,13]', exam: r`$t_{0,975;24}=2{,}064$ ; $E=2{,}064\times\frac{10}{5}=4{,}128$ ; $IC_{95\%}=[45{,}87\,;\,54{,}13]$.`, mistakes: ['t à 25 ddl.'] },
    }],
  },
  {
    id: 'e-ch2-c3', chapterId: 'ch2', title: 'Cas pratique : satisfaction client (proportion)', source: 'Chapitre 2.pdf — Cas pratique : Satisfaction Client', sourceKind: 'cours', concepts: ['c2-prop'], difficulty: 1,
    statement: r`Sur 400 clients interrogés, 300 sont satisfaits. Estimer par intervalle de confiance à 95 % la proportion de clients satisfaits.`,
    recognition: 'Variable qualitative ⇒ proportion (Wald).', strategy: 'p = x/n → E = 1,96√(p(1−p)/n) → bornes.',
    questions: [{
      id: 'ec23-1', concept: 'c2-prop', prompt: 'Marge d’erreur E (4 décimales).', hint: '1,96 √(0,75 × 0,25/400).', answer: { type: 'number', value: 0.0424, tol: 0.0005 },
      correction: { asked: 'Marge pour une proportion.', recognize: '« 300 sont satisfaits ».', formula: r`$E=z\sqrt{\frac{\hat p(1-\hat p)}{n}}$`, substitution: r`$1{,}96\sqrt{\frac{0{,}75\times0{,}25}{400}}$`, steps: ['p̂ = 0,75', '0,1875/400 = 0,00046875 ; √ = 0,02165', '× 1,96 = 0,0424'], result: 'IC = [70,76 % ; 79,24 %]', exam: r`$\hat p=0{,}75$ ; $E=1{,}96\sqrt{\frac{0{,}75\times0{,}25}{400}}=0{,}0424$ ; $IC_{95\%}=[70{,}76\%\,;\,79{,}24\%]$.`, mistakes: [] },
    }],
  },
  {
    id: 'e-ch2-c4', chapterId: 'ch2', title: 'IC de la variance (quantiles inversés)', source: 'Chapitre 2.pdf / Maîtriser_les_Intervalles_de_Confiance.pdf — Le piège du dénominateur', sourceKind: 'cours', concepts: ['c2-var'], difficulty: 2,
    statement: r`Échantillon : $n = 16$ ; variance $S^2 = 25$ ; niveau de confiance 95 %. On donne $\chi^2_{sup}=27{,}488$ et $\chi^2_{inf}=6{,}262$ (15 ddl). Construire l’IC de la variance puis de l’écart-type.`,
    recognition: '« variance » ⇒ χ² à n − 1 ddl, quantiles inversés.', strategy: '(n − 1)S² = 375 → 375/χ²sup et 375/χ²inf → racines.',
    questions: [{
      id: 'ec24-1', concept: 'c2-var', prompt: 'Borne supérieure de l’IC de σ² (2 décimales).', hint: '375 / 6,262.', answer: { type: 'number', value: 59.89, tol: 0.01 },
      correction: { asked: 'IC de la variance.', recognize: 'Petit quantile ⇒ grande borne.', formula: r`$\left[\frac{(n-1)S^2}{\chi^2_{sup}};\frac{(n-1)S^2}{\chi^2_{inf}}\right]$`, substitution: r`$\left[\frac{375}{27{,}488};\frac{375}{6{,}262}\right]$`, steps: ['15 × 25 = 375', '375/27,488 = 13,64', '375/6,262 = 59,89', 'σ : √13,64 = 3,69 ; √59,89 = 7,74'], result: 'σ² ∈ [13,64 ; 59,89] ; σ ∈ [3,69 ; 7,74]', exam: r`$IC_{95\%}(\sigma^2)=\left[\frac{375}{27{,}488};\frac{375}{6{,}262}\right]=[13{,}64\,;\,59{,}89]$ et $IC_{95\%}(\sigma)=[3{,}69\,;\,7{,}74]$.`, mistakes: ['Quantiles non inversés.'] },
    }],
  },
  {
    id: 'e-ch2-c5', chapterId: 'ch2', title: 'Efficacité des campagnes A/B', source: 'Chapitre 2.pdf — Cas pratique : efficacité des campagnes A/B', sourceKind: 'cours', concepts: ['c2-prop'], difficulty: 2,
    statement: r`Campagne A : 200 succès / 500. Campagne B : 150 succès / 500. Construire l’IC à 95 % de $p_A-p_B$ et conclure.`,
    recognition: 'Deux proportions indépendantes ⇒ IC de Wald de la différence.', strategy: 'Différence → erreur-type → IC → test du zéro.',
    questions: [{
      id: 'ec25-1', concept: 'c2-prop', prompt: 'Borne inférieure de l’IC de pA − pB (4 décimales).', hint: '0,10 − 1,96 × 0,030.', answer: { type: 'number', value: 0.0412, tol: 0.0005 },
      correction: { asked: 'IC d’une différence de proportions.', recognize: 'A/B testing.', formula: r`$(p_A-p_B)\pm z\sqrt{\frac{p_A(1-p_A)}{n_A}+\frac{p_B(1-p_B)}{n_B}}$`, substitution: r`$0{,}10\pm1{,}96\sqrt{\frac{0{,}24}{500}+\frac{0{,}21}{500}}$`, steps: ['Erreur-type = √(0,00048 + 0,00042) = √0,0009 = 0,030', 'E = 0,0588', '[0,0412 ; 0,1588]'], result: '0 ∉ IC, bornes positives', exam: r`$IC_{95\%}(p_A-p_B)=0{,}10\pm1{,}96\times0{,}030=[0{,}0412\,;\,0{,}1588]$. 0 n’appartient pas à l’intervalle et ses bornes sont positives : la campagne A a un taux de succès significativement supérieur au seuil de 5 %.`, mistakes: [] },
    }],
  },
  {
    id: 'e-ch2-c6', chapterId: 'ch2', title: 'Estimation par maximum de vraisemblance', source: 'Chapitre 2.pdf — Exercice : estimation par maximum de vraisemblance', sourceKind: 'cours', concepts: ['c2-mle'], difficulty: 3,
    statement: r`On considère deux observations indépendantes $X_1$ et $X_2$, issues d’une population qui suit une loi normale $N(\mu,\sigma^2)$. On observe les valeurs suivantes : $x_1=4$, $x_2=6$.

- Écrire la fonction de densité de la loi normale.
- Construire la fonction de vraisemblance.
- Déterminer la fonction logarithmique de vraisemblance.
- Calculer l’estimateur du maximum de vraisemblance de $\mu$.
- Calculer l’estimateur du maximum de vraisemblance de $\sigma^2$.`,
    recognition: '« maximum de vraisemblance » ⇒ recette densité → L → ln L → dérivées.', strategy: 'Dérouler les 5 étapes avec n = 2.',
    questions: [
      {
        id: 'ec26-1', concept: 'c2-mle', prompt: 'Estimation de μ.', hint: 'Dérivée de ℓ par rapport à μ : (4 − μ) + (6 − μ) = 0.', answer: { type: 'number', value: 5, tol: 0.001 },
        correction: {
          asked: 'L’EMV de μ.', recognize: 'Dérivée nulle.', formula: r`$\frac{\partial\ell}{\partial\mu}=\frac{1}{\sigma^2}\sum(x_i-\mu)=0$`, substitution: r`$(4-\mu)+(6-\mu)=0$`,
          steps: [r`Densité : $f(x)=\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$`, r`$L=\frac{1}{2\pi\sigma^2}e^{-\frac{(4-\mu)^2+(6-\mu)^2}{2\sigma^2}}$`, r`$\ell=-\ln(2\pi)-\ln\sigma^2-\frac{(4-\mu)^2+(6-\mu)^2}{2\sigma^2}$`, '10 − 2μ = 0 ⇒ μ̂ = 5'],
          result: 'μ̂ = 5', exam: r`$\frac{\partial\ell}{\partial\mu}=\frac{(4-\mu)+(6-\mu)}{\sigma^2}=0\Rightarrow10-2\mu=0\Rightarrow\hat\mu=5=\bar x$.`, mistakes: ['Oublier le signe moins dans l’exponentielle.'],
        },
      },
      {
        id: 'ec26-2', concept: 'c2-mle', prompt: 'Estimation de σ².', hint: 'σ̂² = (1/n)Σ(xᵢ − μ̂)².', answer: { type: 'number', value: 1, tol: 0.001 },
        correction: { asked: 'L’EMV de σ².', recognize: 'Dérivée par rapport à σ².', formula: r`$\hat\sigma^2=\frac1n\sum(x_i-\hat\mu)^2$`, substitution: r`$\frac{(4-5)^2+(6-5)^2}{2}$`, steps: ['(1 + 1)/2 = 1'], result: 'σ̂² = 1', exam: r`$\frac{\partial\ell}{\partial\sigma^2}=-\frac{2}{2\sigma^2}+\frac{\sum(x_i-\hat\mu)^2}{2\sigma^4}=0\Rightarrow\hat\sigma^2=\frac{(4-5)^2+(6-5)^2}{2}=1$.`, mistakes: ['Diviser par n − 1 = 1 (donnerait 2).'] },
      },
    ],
  },

  // ───────────────────────────── CHAPITRE 3 ─────────────────────────────
  {
    id: 'e-ch3-chi2',
    chapterId: 'ch3',
    title: 'Le sexe du client et l’achat d’un produit promotionnel (χ²)',
    source: 'chapitre 1 — Exercice (diapo 52) + Solution khi deux.pdf',
    sourceKind: 'cours',
    concepts: ['c3-chi2', 'c3-steps'],
    difficulty: 2,
    statement: r`Une boutique veut savoir si le sexe du client est lié au fait d’acheter ou non un produit promotionnel. Elle observe 100 clients :

| | Achète | N’achète pas | Total |
|---|---|---|---|
| Hommes | 30 | 20 | 50 |
| Femmes | 40 | 10 | 50 |
| Total | 70 | 30 | 100 |

Question : le fait d’acheter dépend-il du sexe du client ? Seuil : $\alpha = 5\%$.`,
    recognition: 'Deux variables qualitatives dans un tableau de contingence ⇒ χ² d’indépendance.',
    strategy: 'H0 / H1 → effectifs théoriques → 4 contributions → χ² → ddl → valeur critique → décision → conclusion.',
    questions: [
      {
        id: 'ex-chi-1', concept: 'c3-chi2', prompt: 'Formuler H0 et H1.', hint: 'H0 = indépendance.', answer: { type: 'open' },
        correction: { asked: 'Les hypothèses.', recognize: 'Test d’indépendance.', formula: '—', substitution: '—', steps: ['H0 : le sexe et l’achat sont indépendants', 'H1 : le sexe et l’achat sont liés'], result: 'H0 indépendance / H1 lien', exam: 'H₀ : le sexe et l’achat sont indépendants. H₁ : le sexe et l’achat sont liés. Seuil α = 5 %.', mistakes: ['Écrire H0 : « il y a un lien ».'] },
      },
      {
        id: 'ex-chi-2', concept: 'c3-chi2', prompt: 'Effectif théorique « Hommes qui achètent ».', hint: '50 × 70 / 100.', answer: { type: 'number', value: 35, tol: 0.001 },
        correction: { asked: 'E sous indépendance.', recognize: 'Formule ligne × colonne / total.', formula: r`$T=\frac{\text{total ligne}\times\text{total colonne}}{\text{total général}}$`, substitution: r`$\frac{50\times70}{100}$`, steps: ['Hommes achètent : 35', 'Hommes n’achètent pas : 50 × 30/100 = 15', 'Femmes : 35 et 15'], result: 'E = 35 ; 15 ; 35 ; 15', exam: r`$E_{H,A}=\frac{50\times70}{100}=35$, $E_{H,\bar A}=15$, $E_{F,A}=35$, $E_{F,\bar A}=15$ (tous ≥ 5).`, mistakes: [] },
      },
      {
        id: 'ex-chi-3', concept: 'c3-chi2', prompt: 'Valeur du χ² calculé (3 décimales).', hint: '(30−35)²/35 + (20−15)²/15 + (40−35)²/35 + (10−15)²/15.', answer: { type: 'number', value: 4.762, tol: 0.003 },
        correction: {
          asked: 'La statistique χ².', recognize: 'Somme des contributions.', formula: r`$\chi^2=\sum\frac{(O-E)^2}{E}$`, substitution: r`$\frac{(30-35)^2}{35}+\frac{(20-15)^2}{15}+\frac{(40-35)^2}{35}+\frac{(10-15)^2}{15}$`,
          steps: ['25/35 = 0,714', '25/15 = 1,667', '0,714 + 1,667 + 0,714 + 1,667 = 4,762'], result: 'χ² = 4,762', exam: r`$\chi^2=0{,}714+1{,}667+0{,}714+1{,}667=4{,}762$.`, mistakes: ['Oublier le carré.'],
          calc: { mode: 'NORMAL', steps: [{ keys: ['2', '×', '25', 'a/b', '35', '+', '2', '×', '25', 'a/b', '15', '='] }, { keys: ['CHANGE'], note: 'si le résultat s’affiche en fraction (100/21)' }], expected: '100/21 ≈ 4,761904762', interpretation: 'χ² calculé.' },
        },
      },
      {
        id: 'ex-chi-4', concept: 'c3-chi2', prompt: 'Décision au seuil de 5 %.', hint: 'ddl = 1 ; critique 3,841.',
        answer: { type: 'choice', options: ['On rejette H0 : achat et sexe sont liés', 'On ne rejette pas H0'], correct: 0 },
        correction: { asked: 'Décision et conclusion.', recognize: 'Comparer à χ²₀,₀₅;₁.', formula: r`$ddl=(r-1)(c-1)$`, substitution: '(2 − 1)(2 − 1) = 1', steps: ['χ² critique = 3,841', '4,762 > 3,841'], result: 'Rejet de H0', exam: r`$ddl=(2-1)(2-1)=1$ ; $\chi^2_{crit}=3{,}841$. Comme $4{,}762>3{,}841$, on rejette $H_0$ : il existe une association statistiquement significative entre le sexe et la décision d’achat au seuil de 5 % (les femmes achètent davantage : 80 % contre 60 %).`, mistakes: [] },
      },
    ],
  },
  {
    id: 'e-ch3-canal',
    chapterId: 'ch3',
    title: 'Satisfaction et canal d’achat (χ²)',
    source: 'chapitre 1 — diapos 50-51 (exemple)',
    sourceKind: 'cours',
    concepts: ['c3-chi2'],
    difficulty: 2,
    statement: r`Une entreprise e-commerce souhaite savoir si la satisfaction client dépend du canal d’achat. Elle interroge 200 clients et obtient le tableau suivant :

| Canal d’achat | Satisfait | Non satisfait | Total |
|---|---|---|---|
| Site web | 70 | 30 | 100 |
| Application mobile | 80 | 20 | 100 |
| Total | 150 | 50 | 200 |

Question : au seuil de 5 %, la satisfaction est-elle liée au canal d’achat ?`,
    flags: ['Le cours ne donne que les hypothèses : la suite de la correction est rédigée par StatLab.', 'Le tableau est reconstruit à partir du texte extrait du PDF (alignement des lignes) : vérifie-le sur ta diapo 50.'],
    recognition: 'Deux variables qualitatives ⇒ χ² d’indépendance.',
    strategy: 'Même méthode que l’exercice « sexe et achat ».',
    questions: [
      {
        id: 'ex-can-1', concept: 'c3-chi2', prompt: 'χ² calculé (3 décimales).', hint: 'E = 75 et 25 pour chaque canal.', answer: { type: 'number', value: 2.667, tol: 0.003 },
        correction: { asked: 'La statistique χ².', recognize: 'Tableau 2×2.', formula: r`$\chi^2=\sum\frac{(O-E)^2}{E}$`, substitution: r`$\frac{(70-75)^2}{75}+\frac{(30-25)^2}{25}+\frac{(80-75)^2}{75}+\frac{(20-25)^2}{25}$`, steps: ['E = 100 × 150/200 = 75 ; 100 × 50/200 = 25', '25/75 = 0,333 (×2) ; 25/25 = 1 (×2)', 'χ² = 2,667'], result: 'χ² ≈ 2,667', exam: r`$\chi^2=2\times\frac{25}{75}+2\times\frac{25}{25}\approx2{,}667$.`, mistakes: [] },
      },
      {
        id: 'ex-can-2', concept: 'c3-chi2', prompt: 'Décision.', hint: 'Critique 3,841 (1 ddl).',
        answer: { type: 'choice', options: ['Rejet de H0', 'Non-rejet de H0'], correct: 1 },
        correction: { asked: 'Décision.', recognize: '2,667 vs 3,841.', formula: '—', substitution: '2,667 < 3,841', steps: ['Non-rejet'], result: 'Indépendance non rejetée', exam: r`$\chi^2=2{,}667<3{,}841$ : on ne rejette pas $H_0$ ; au seuil de 5 %, on ne peut pas conclure que la satisfaction dépend du canal d’achat.`, mistakes: ['Conclure « les variables sont indépendantes » de façon certaine.'] },
      },
    ],
  },
  {
    id: 'e-ch3-panier',
    chapterId: 'ch3',
    title: 'Le panier moyen a-t-il changé ? (Student)',
    source: 'chapitre 1 — Exercice loi de Student (diapos 65-70)',
    sourceKind: 'cours',
    concepts: ['c3-mean', 'c3-steps'],
    difficulty: 2,
    statement: r`Une entreprise souhaite vérifier si le panier moyen de ses clients a changé. Avant une campagne marketing, le panier moyen était de 50. Après la campagne, on prélève un échantillon de $n=10$ clients. On obtient : $\bar x=47{,}5$ et $s=7{,}5$.
Au seuil de signification $\alpha=5\%$, peut-on affirmer que le panier moyen a changé ?

- Écrire les hypothèses $H_0$ et $H_1$.
- Calculer la statistique de test W.
- Donner la loi suivie par W sous $H_0$.
- Déterminer la valeur critique pour un test bilatéral à 5 %.
- Conclure.`,
    flags: ['Incohérence dans le cours : l’énoncé donne s = 7,5, mais la correction utilise s = 7 (W ≈ −1,13). Avec les données de l’énoncé, W ≈ −1,054. La conclusion est la même.'],
    recognition: '« a changé » ⇒ bilatéral ; n = 10, σ inconnu ⇒ Student 9 ddl.',
    strategy: 'H0 : μ = 50 → W → t(9) → ±2,262 → décision.',
    questions: [
      {
        id: 'ex-pan-1', concept: 'c3-mean', prompt: 'Hypothèses.', hint: '« a changé » ⇒ ≠.', answer: { type: 'open' },
        correction: { asked: 'H0 / H1.', recognize: 'Bilatéral.', formula: '—', substitution: '—', steps: ['H0 : μ = 50', 'H1 : μ ≠ 50'], result: 'Test bilatéral', exam: 'Comme la question demande si le panier moyen a changé, le test est bilatéral : H₀ : μ = 50 ; H₁ : μ ≠ 50.', mistakes: ['H1 : μ < 50 (la question ne donne pas de sens).'] },
      },
      {
        id: 'ex-pan-2', concept: 'c3-mean', prompt: 'Statistique W avec les données de l’énoncé (3 décimales).', hint: '(47,5 − 50)/(7,5/√10).', answer: { type: 'number', value: -1.054, tol: 0.003 },
        correction: { asked: 'La statistique de test.', recognize: 'σ inconnu ⇒ s.', formula: r`$W=\frac{\bar x-\mu_0}{s/\sqrt n}$`, substitution: r`$\frac{47{,}5-50}{7{,}5/\sqrt{10}}$`, steps: ['7,5/√10 = 2,372', '−2,5/2,372 = −1,054', '(Corrigé du cours avec s = 7 : −2,5/2,214 = −1,13)'], result: 'W ≈ −1,054 (−1,13 dans le corrigé)', exam: r`$W_{obs}=\frac{47{,}5-50}{7{,}5/\sqrt{10}}\approx-1{,}05$.`, mistakes: ['Oublier √n.'], calc: { mode: 'NORMAL', steps: [{ keys: ['(', '47.5', '−', '50', ')', '÷', '(', '7.5', '÷', '√', '10', ')', '='] }], expected: '−1,054092553', interpretation: 'Valeur observée.' } },
      },
      {
        id: 'ex-pan-3', concept: 'c3-mean', prompt: 'Valeur critique (bilatéral, 5 %).', hint: 't₀,₉₇₅;₉.', answer: { type: 'number', value: 2.262, tol: 0.001 },
        correction: { asked: 'Valeur critique.', recognize: 'Loi t(9).', formula: r`$t_{0,975;9}$`, substitution: 'ddl = 10 − 1 = 9', steps: ['Table : 2,262'], result: '±2,262', exam: r`Sous $H_0$, $W\sim t(9)$ ; $t_{0,975;9}=2{,}262$ ; zone de rejet : $W<-2{,}262$ ou $W>2{,}262$.`, mistakes: ['t(10) = 2,228.'] },
      },
      {
        id: 'ex-pan-4', concept: 'c3-mean', prompt: 'Conclusion.', hint: '|W| vs 2,262.', answer: { type: 'choice', options: ['Rejet de H0 : le panier a changé', 'Non-rejet de H0'], correct: 1 },
        correction: { asked: 'Décision.', recognize: '|W| < 2,262.', formula: '—', substitution: '1,05 < 2,262', steps: ['Non-rejet'], result: 'On ne rejette pas H0', exam: r`$|W_{obs}|\approx1{,}05<2{,}262$ : la valeur observée n’est pas dans la zone de rejet. On ne rejette pas $H_0$ au seuil de 5 % : on ne peut pas affirmer que le panier moyen a changé.`, mistakes: [] },
      },
    ],
  },
  {
    id: 'e-ch3-salaire',
    chapterId: 'ch3',
    title: 'Salaire des administrateurs de banques de données (test Z)',
    source: 'chapitre 3.pdf — Exemple : test d’hypothèse sur une moyenne',
    sourceKind: 'cours',
    concepts: ['c3-mean', 'c3-steps'],
    difficulty: 1,
    statement: r`D’après une société conseil, le salaire annuel moyen d’administrateur de banques de données serait de 49 738 euros. Une enquête effectuée sur un échantillon aléatoire de 36 entreprises de ce secteur donne : salaire moyen 50 200 euros ; écart type 1 560 euros.
Est-ce que les résultats de cette enquête permettraient de supporter l’affirmation de cette société conseil ? Utiliser un seuil de signification $\alpha=0{,}05$.`,
    recognition: 'Une moyenne vs une référence, n = 36 ≥ 30 ⇒ test Z bilatéral.', strategy: 'H0 : μ = 49 738 → Z → ±1,96 → décision.',
    questions: [
      {
        id: 'ex-sal-1', concept: 'c3-mean', prompt: 'Valeur de Z (2 décimales).', hint: '462/(1560/6).', answer: { type: 'number', value: 1.78, tol: 0.005 },
        correction: { asked: 'Statistique Z.', recognize: 'n ≥ 30.', formula: r`$Z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}$`, substitution: r`$\frac{50200-49738}{1560/\sqrt{36}}$`, steps: ['1560/6 = 260', '462/260 = 1,777'], result: 'Z ≈ 1,78', exam: r`$Z=\frac{50200-49738}{1560/6}=\frac{462}{260}\approx1{,}78$.`, mistakes: [] },
      },
      {
        id: 'ex-sal-2', concept: 'c3-mean', prompt: 'Décision.', hint: '±1,96.', answer: { type: 'choice', options: ['Rejet de H0', 'Non-rejet de H0 : affirmation compatible'], correct: 1 },
        correction: { asked: 'Décision.', recognize: 'Bilatéral 5 %.', formula: 'Rejet si |Z| > 1,96', substitution: '−1,96 < 1,78 < 1,96', steps: ['Région de non-rejet'], result: 'Non-rejet', exam: 'H₀ : μ = 49 738 ; H₁ : μ ≠ 49 738. −1,96 < 1,78 < 1,96 : on ne rejette pas H₀ au seuil de 5 %. L’écart de 462 € n’est pas significatif ; les données sont compatibles avec l’affirmation de la société.', mistakes: [] },
      },
    ],
  },
  {
    id: 'e-ch3-var',
    chapterId: 'ch3',
    title: 'Variabilité des résultats aux tests de dextérité (test sur une variance)',
    source: 'chapitre 3.pdf — Exemple : test sur une variance',
    sourceKind: 'cours',
    concepts: ['c3-var'],
    difficulty: 2,
    statement: r`Selon le responsable de l’application de tests d’évaluation de l’entreprise P, la variabilité des résultats aux tests de dextérité n’excède pas 144 (écart type = 12). Les résultats à ce test obtenus par un échantillon aléatoire de 20 employés donnent une somme des carrés des écarts par rapport à la moyenne de 2 952. On suppose que l’échantillon aléatoire provient d’une population normale.
L’hypothèse selon laquelle $\sigma^2$ n’excède pas 144 est-elle acceptable au seuil de signification $\alpha=0{,}05$ ?`,
    recognition: '« variabilité n’excède pas » ⇒ test χ² sur une variance, unilatéral à droite.', strategy: 'χ² = Σ(x − x̄)²/σ₀² vs χ²₀,₀₅;₁₉ = 30,1435.',
    questions: [
      {
        id: 'ex-var-1', concept: 'c3-var', prompt: 'χ² calculé.', hint: '2952/144.', answer: { type: 'number', value: 20.5, tol: 0.001 },
        correction: { asked: 'Statistique du test.', recognize: 'Variance ⇒ χ²(n − 1).', formula: r`$\chi^2=\frac{\sum(X-\bar X)^2}{\sigma_0^2}$`, substitution: '2952/144', steps: ['= 20,5'], result: 'χ² = 20,5', exam: r`$\chi^2=\frac{2952}{144}=20{,}5$.`, mistakes: ['Diviser par 12.'] },
      },
      {
        id: 'ex-var-2', concept: 'c3-var', prompt: 'Décision (critique 30,1435).', hint: 'Unilatéral à droite.', answer: { type: 'choice', options: ['Rejet de H0', 'Non-rejet de H0'], correct: 1 },
        correction: { asked: 'Décision.', recognize: 'H1 : σ² > 144.', formula: r`rejet si $\chi^2>\chi^2_{0,05;19}$`, substitution: '20,5 < 30,1435', steps: ['Non-rejet'], result: 'Non-rejet', exam: r`H₀ : σ² = 144 ; H₁ : σ² > 144. $\chi^2=20{,}5<30{,}1435$ : on ne rejette pas H₀. La variance observée ($s^2=2952/19\approx155{,}37$) ne fournit pas de preuve suffisante, au seuil de 5 %, que la variance dépasse 144.`, mistakes: [] },
      },
    ],
  },
  {
    id: 'e-ch3-ds',
    chapterId: 'ch3',
    title: 'DS — Stress et genre des étudiants (t de Student, SPSS)',
    source: 'dsstat.docx — DS : comparaison de deux moyennes (énoncé : exercice statistique.pdf p. 2)',
    sourceKind: 'ds',
    concepts: ['c1-variables', 'c3-two', 'c3-spss', 'c3-logic'],
    difficulty: 2,
    statement: r`Une université souhaite étudier si le niveau moyen de stress ressenti par les étudiants diffère selon le genre. Une enquête a été réalisée auprès de 120 étudiants. Le score moyen de stress est calculé à partir de huit questions du questionnaire, chaque question étant évaluée sur une échelle de 1 à 5. On souhaite comparer le score moyen de stress entre les étudiants de genre masculin et féminin. La variable étudiée est Stress_Moy, et la variable de regroupement est Genre.

1. Identifier la variable quantitative et la variable qualitative.
2. Formuler les hypothèses statistiques H0 et H1.
3. Déterminer le type de test statistique approprié.
4. Réaliser le test t de Student pour échantillons indépendants sur SPSS.
5. Vérifier l’égalité des variances à l’aide du test de Levene.
6. Déterminer la valeur de t observée et la p-value.
7. Comparer la p-value au seuil de signification de 5 %.
8. Conclure sur l’existence d’une différence significative du stress moyen selon le genre.
9. À partir du tableau Independent Samples Test obtenu sur SPSS, déterminer les degrés de liberté du test de Student. En utilisant la table de Student, donner la valeur critique de t théorique au seuil de signification de 5 %, pour un test bilatéral. Préciser la règle de décision et conclure.
10. Quelle est la différence entre un test Student à échantillons indépendants et un test Student apparié ?

**Sortie SPSS (valeurs du corrigé)** : Statistiques de groupe — groupe 1 : N = 51, moyenne 3,0288 ; groupe 2 : N = 69, moyenne 3,0038. Test de Levene : F = 0,000, Sig. = 0,997. Ligne « Hypothèse de variances égales » : t = 0,172, ddl = 118, Sig. (bilatérale) = 0,864.`,
    flags: ['Le tableau SPSS est une image dans le DS : les valeurs affichées sont reprises du corrigé (dsstat.docx).'],
    recognition: 'Quanti (Stress_Moy) × quali à 2 groupes (Genre) ⇒ t de Student indépendant + Levene.',
    strategy: 'Variables → H0/H1 → choix du test → Levene → bonne ligne → t, ddl, p → décision (p-value ET valeur critique) → conclusion → indépendant vs apparié.',
    questions: [
      {
        id: 'ds-1', concept: 'c1-variables', prompt: 'Q1 — Quelle est la variable quantitative ?', hint: 'Celle dont on calcule une moyenne.', answer: { type: 'choice', options: ['Genre', 'Stress_Moy'], correct: 1 },
        correction: { asked: 'Identifier les variables.', recognize: 'Quanti = on peut en faire une moyenne.', formula: '—', substitution: '—', steps: ['Stress_Moy : quantitative (score moyen sur 8 questions)', 'Genre : qualitative (masculin / féminin), variable de regroupement'], result: 'Stress_Moy quanti ; Genre quali', exam: 'Stress_Moy est la variable quantitative : elle représente le score moyen de stress de chaque étudiant, calculé à partir des huit questions. Genre est la variable qualitative : elle répartit les étudiants en deux groupes (masculin et féminin).', mistakes: ['Dire que Genre est quantitatif parce qu’il est codé 1 / 2.'] },
      },
      {
        id: 'ds-2', concept: 'c3-logic', prompt: 'Q2-Q3 — Hypothèses et type de test.', hint: 'Bilatéral, deux groupes différents.', answer: { type: 'open' },
        correction: { asked: 'H0, H1 et le test.', recognize: '« diffère selon le genre » ⇒ bilatéral ; 2 groupes indépendants.', formula: r`$H_0:\mu_1=\mu_2$ ; $H_1:\mu_1\neq\mu_2$`, substitution: '—', steps: ['Test t de Student pour deux échantillons indépendants', 'Bilatéral, α = 0,05'], result: 't indépendant bilatéral', exam: 'H₀ : il n’existe pas de différence entre le niveau moyen de stress des étudiants masculins et féminins (μ₁ = μ₂). H₁ : il existe une différence (μ₁ ≠ μ₂). On utilise le test t de Student pour deux échantillons indépendants, car on compare la moyenne d’une variable quantitative entre deux groupes différents ; le test est bilatéral, α = 0,05.', mistakes: ['Choisir le test apparié.'] },
      },
      {
        id: 'ds-4', concept: 'c3-spss', prompt: 'Q4 — Procédure SPSS.', hint: 'Analyse → Comparer les moyennes…', answer: { type: 'open' },
        correction: { asked: 'Les étapes SPSS.', recognize: 'Test T pour échantillons indépendants.', formula: '—', substitution: '—', steps: ['Analyse', 'Comparer les moyennes', 'Test T pour échantillons indépendants', 'Stress_Moy → variable à tester', 'Genre → variable de regroupement', 'Définir les groupes (1 et 2)', 'OK'], result: 'Procédure', exam: 'Analyse → Comparer les moyennes → Test T pour échantillons indépendants ; Stress_Moy dans « Variable(s) à tester », Genre dans « Variable de regroupement » ; Définir les groupes : 1 et 2 ; OK.', mistakes: ['Inverser les deux variables.'] },
      },
      {
        id: 'ds-5', concept: 'c3-spss', prompt: 'Q5 — Levene Sig. = 0,997 : quelle ligne utiliser ?', hint: 'Sig. > 0,05 ⇒ variances égales.', answer: { type: 'choice', options: ['Hypothèse de variances égales', 'Hypothèse de variances inégales'], correct: 0 },
        correction: { asked: 'Lecture de Levene.', recognize: 'H0 de Levene : variances égales.', formula: '—', substitution: '0,997 > 0,05', steps: ['Levene non significatif ⇒ variances égales ⇒ ligne 1'], result: 'Ligne 1', exam: 'Test de Levene : F = 0,000, Sig. = 0,997 > 0,05. Le test n’est pas significatif : on considère les variances des deux groupes comme égales et on utilise la ligne « Hypothèse de variances égales ».', mistakes: [] },
      },
      {
        id: 'ds-7', concept: 'c3-logic', prompt: 'Q6-Q8 — t = 0,172 ; p = 0,864. Décision ?', hint: 'p vs 0,05.', answer: { type: 'choice', options: ['Rejet de H0 : différence significative', 'Non-rejet de H0 : pas de différence significative'], correct: 1 },
        correction: { asked: 'Décision par la p-value.', recognize: 'p ≥ α ⇒ non-rejet.', formula: 'Rejet si p < α', substitution: '0,864 > 0,05', steps: ['Non-rejet de H0', 'Moyennes 3,0288 (n = 51) et 3,0038 (n = 69) très proches'], result: 'Pas de différence significative', exam: 't observé = 0,172 ; p-value = 0,864 > 0,05 : on ne rejette pas H₀. Les moyennes (3,0288 et 3,0038) sont très proches : il n’y a pas de différence statistiquement significative du stress moyen selon le genre.', mistakes: ['Écrire « on accepte H1 ».'] },
      },
      {
        id: 'ds-9', concept: 'c3-two', prompt: 'Q9 — Valeur critique t théorique (ddl = 118, bilatéral 5 %).', hint: 'Table de Student ≈ 1,980.', answer: { type: 'number', value: 1.98, tol: 0.005 },
        correction: { asked: 'ddl, valeur critique et règle.', recognize: 'ddl = n₁ + n₂ − 2.', formula: r`$ddl=n_1+n_2-2$`, substitution: '51 + 69 − 2 = 118', steps: ['t₀,₉₇₅;₁₁₈ ≈ 1,980', 'Règle : rejet si |t| > 1,980', '|0,172| < 1,980 ⇒ non-rejet'], result: 't critique ≈ 1,980', exam: 'ddl = 118 ; t théorique ≈ ±1,980 (bilatéral, 5 %). Règle : si |t observé| > 1,980, on rejette H₀ ; sinon on ne rejette pas H₀. Ici |0,172| < 1,980 : on ne rejette pas H₀, même conclusion qu’avec la p-value.', mistakes: ['ddl = 119.'] },
      },
      {
        id: 'ds-10', concept: 'c3-two', prompt: 'Q10 — Différence entre test indépendant et test apparié.', hint: 'Mêmes personnes ou non ?', answer: { type: 'open' },
        correction: { asked: 'Distinction conceptuelle.', recognize: 'Lien entre les observations.', formula: '—', substitution: '—', steps: ['Indépendant : deux groupes différents', 'Apparié : deux mesures liées sur les mêmes individus'], result: '—', exam: 'Le test t pour échantillons indépendants compare deux groupes différents dont les individus ne sont pas les mêmes (ex. stress des étudiants masculins vs féminins). Le test t apparié compare deux mesures liées, généralement prises sur les mêmes personnes (ex. stress des mêmes étudiants avant et après une formation). Le test indépendant compare deux groupes différents, le test apparié deux mesures liées.', mistakes: [] },
      },
    ],
  },
  {
    id: 'e-ch3-plateformes',
    chapterId: 'ch3',
    title: 'Satisfaction sur deux plateformes (application SPSS)',
    source: 'chapitre 3.pdf — Application par SPSS',
    sourceKind: 'cours',
    concepts: ['c3-spss'],
    difficulty: 1,
    statement: r`Une entreprise de commerce électronique compare la satisfaction de ses clients sur deux plateformes. L’échantillon comprend 30 clients au total : 15 clients pour la plateforme A et 15 clients pour la plateforme B. La satisfaction est mesurée sur une échelle de 0 à 100. Objectif : déterminer si les deux plateformes présentent des niveaux moyens de satisfaction différents.

**Résultats SPSS** : Sig. de Levene = 0,538 ; différence des moyennes = 8,13 ; t = 3,992 ; ddl = 28 ; Sig. (bilatérale) = 0,0004.`,
    recognition: 'Deux plateformes = deux groupes indépendants.', strategy: 'Levene → ligne → p-value → conclusion.',
    questions: [{
      id: 'ex-pla-1', concept: 'c3-spss', prompt: 'Conclusion au seuil de 5 %.', hint: 'Levene 0,538 ⇒ ligne 1 ; p = 0,0004.', answer: { type: 'choice', options: ['Différence significative', 'Pas de différence significative'], correct: 0 },
      correction: { asked: 'Lecture SPSS.', recognize: 'Levene > 0,05 ; p < 0,05.', formula: '—', substitution: '0,538 > 0,05 ; 0,0004 < 0,05', steps: ['Variances égales ⇒ « Equal variances assumed »', 't = 3,992 ; ddl = 28 = 15 + 15 − 2', 'p = 0,0004 < 0,05 ⇒ rejet de H0'], result: 'Différence significative', exam: 'H₀ : μA = μB ; H₁ : μA ≠ μB. Sig. de Levene = 0,538 > 0,05 : on retient la ligne « variances égales ». t = 3,992, ddl = 28, p-value = 0,0004 < 0,05 : on rejette H₀ ; les deux plateformes présentent des niveaux moyens de satisfaction significativement différents (écart de 8,13 points).', mistakes: [] },
    }],
  },
  {
    id: 'e-ch3-diet',
    chapterId: 'ch3',
    title: 'Diet study (test apparié)',
    source: 'chapitre 3.pdf — Exercice pratique sur SPSS : Diet study',
    sourceKind: 'cours',
    concepts: ['c3-two'],
    difficulty: 1,
    statement: r`Une étude porte sur 16 patients suivis au cours de quatre périodes. Le poids et le taux de triglycérides sont mesurés avant et après l’application d’un régime alimentaire prescrit par une nutritionniste. Déterminer si le régime alimentaire entraîne une modification significative du poids et du taux de triglycérides.

1. Identifier le test statistique approprié pour comparer les mesures avant et après le régime, puis justifier le choix d’un test apparié.
2. Formuler les hypothèses statistiques pour chaque variable, au seuil $\alpha = 5\%$.`,
    flags: ['Le fichier de données SPSS n’est pas fourni : seules les questions conceptuelles sont corrigibles.'],
    recognition: '« avant et après » sur les mêmes patients ⇒ apparié.', strategy: 'Justifier, puis H0 : μavant = μaprès.',
    questions: [{
      id: 'ex-diet-1', concept: 'c3-two', prompt: 'Quel test et pourquoi ?', hint: 'Mêmes patients.', answer: { type: 'choice', options: ['t indépendant', 't apparié', 'χ² d’indépendance'], correct: 1 },
      correction: { asked: 'Choix du test.', recognize: 'Mesures répétées sur les mêmes individus.', formula: r`$d_i=x_{après}-x_{avant}$`, substitution: '—', steps: ['Mêmes 16 patients mesurés deux fois ⇒ observations liées', 'Test t pour échantillons appariés, ddl = 16 − 1 = 15', 'SPSS : Analyse → Comparer les moyennes → Test t pour échantillons appariés'], result: 't apparié', exam: 'Le poids (et les triglycérides) sont mesurés avant et après le régime sur les mêmes 16 patients : les observations sont liées deux à deux, on utilise le test t de Student pour échantillons appariés. Pour chaque variable : H₀ : μavant = μaprès ; H₁ : μavant ≠ μaprès (bilatéral, α = 5 %). Si p < 0,05, on rejette H₀ et on compare les moyennes pour préciser le sens de la variation.', mistakes: ['Test indépendant.'] },
    }],
  },

  // ───────────────────────────── CHAPITRE 4 ─────────────────────────────
  {
    id: 'e-ch4-rev',
    chapterId: 'ch4',
    title: 'Heures de révision et notes',
    source: 'Synthèse_des_Modèles_Statistiques — 5. Exemple d’interprétation',
    sourceKind: 'cours',
    concepts: ['c4-r', 'c4-r2', 'c4-reg'],
    difficulty: 1,
    statement: r`On étudie le lien entre les heures de révision (X) et la note obtenue (Y) chez 5 étudiants. Données : X = 1, 2, 3, 4, 5 ; Y = 8, 10, 11, 14, 17. Calculer et interpréter le coefficient de corrélation et le coefficient de détermination.`,
    flags: ['Le cours donne r ≈ 0,98 et R² ≈ 0,96. Le calcul exact donne r = 0,984 et R² = 0,968 (≈ 0,97) ; l’arrondi du cours est approximatif.'],
    recognition: 'Deux variables quantitatives ⇒ Pearson.', strategy: 'Mode LINE ou tableau des écarts.',
    questions: [
      {
        id: 'ex-rev-1', concept: 'c4-r', prompt: 'Coefficient r (3 décimales).', hint: 'Σdx·dy = 22 ; Σdx² = 10 ; Σdy² = 50.', answer: { type: 'number', value: 0.984, tol: 0.003 },
        correction: { asked: 'Coefficient de Pearson.', recognize: 'Quanti × quanti.', formula: r`$r=\frac{\sum dx\,dy}{\sqrt{\sum dx^2\sum dy^2}}$`, substitution: r`$\frac{22}{\sqrt{10\times50}}$`, steps: ['x̄ = 3 ; ȳ = 12', 'dy = −4, −2, −1, 2, 5', 'Σdx·dy = 8 + 2 + 0 + 2 + 10 = 22', 'r = 22/22,36 = 0,984'], result: 'r ≈ 0,984', exam: r`$r=\frac{22}{\sqrt{500}}\approx0{,}98$ : relation linéaire positive et très forte. Attention : cette corrélation ne prouve pas que les révisions causent l’amélioration des notes.`, mistakes: [], calc: { mode: 'STAT LINE : MODE 1 1', steps: [{ keys: ['MODE', '1', '1'] }, { keys: ['1', '(x,y)', '8', 'DATA'], note: '… jusqu’à 5 (x,y) 17 DATA' }, { keys: ['stat:r', '='] }], expected: '0,983869…', interpretation: 'r ≈ 0,98.' } },
      },
      {
        id: 'ex-rev-2', concept: 'c4-r2', prompt: 'R² (3 décimales).', hint: 'r².', answer: { type: 'number', value: 0.968, tol: 0.004 },
        correction: { asked: 'Coefficient de détermination.', recognize: 'R² = r².', formula: '$R^2=r^2$', substitution: '484/500', steps: ['= 0,968'], result: 'R² ≈ 0,968', exam: r`$R^2=r^2\approx0{,}97$ : environ 97 % de la variabilité des notes est expliquée par le modèle linéaire dans cet échantillon (le cours arrondit à 96 %).`, mistakes: [] },
      },
    ],
  },
]
