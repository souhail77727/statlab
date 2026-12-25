import type { Chapter } from './types'

const r = String.raw

export const ch4: Chapter = {
  id: 'ch4',
  number: 4,
  title: 'Corrélation, régression & ANOVA',
  short: 'Régression & ANOVA',
  description:
    'Mesurer un lien entre deux variables quantitatives (r, R²), prédire avec y = aX + b, comparer plus de deux groupes (ANOVA) et tester un ajustement (χ²).',
  sourceFiles: ['Synthèse_des_Modèles_Statistiques (2).pdf'],
  concepts: [
    {
      id: 'c4-r',
      title: 'Le coefficient de corrélation r',
      priority: 'B',
      simple: r`$r$ mesure le **sens** et la **force** de la relation **linéaire** entre deux variables **quantitatives**. Toujours $-1\le r\le1$, sans unité.
$$r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\times\sum(y_i-\bar y)^2}}$$`,
      why: r`Avant de prédire Y à partir de X, on vérifie qu’il existe un lien linéaire suffisant.`,
      how: r`**Signe** : $r>0$ ⇒ même sens ; $r<0$ ⇒ sens contraire. **Force** ($|r|$) : 0–0,2 très faible ; 0,2–0,4 faible ; 0,4–0,6 modérée ; 0,6–0,8 forte ; 0,8–1 très forte (seuils indicatifs du cours).`,
      realExample: r`Heures de révision (1 à 5) et notes (8, 10, 11, 14, 17) : $r\approx0{,}98$, relation positive très forte.`,
      mathExample: r`Test : $H_0:\rho_{xy}=0$ (aucune liaison linéaire) vs $H_1:\rho_{xy}\neq0$ ; p-value < 0,05 ⇒ liaison significative.`,
      derja: 'r qrib men 1 → yemchiw m3a ba3dhom. Qrib men −1 → wa7ed yetla3 wel ekher yahbet. Qrib men 0 → ma famech 3ala9a khattiya.',
      misconceptions: ['Corrélation ≠ causalité.', 'r = 0 ne veut pas dire « aucun lien » : il peut exister un lien non linéaire.', 'Variables ordinales ⇒ coefficient de Spearman, pas Pearson.'],
      visual: 'scatter',
    },
    {
      id: 'c4-r2',
      title: 'Le coefficient de détermination R²',
      priority: 'B',
      simple: r`$$R^2=r^2\quad(0\le R^2\le1)$$ C’est la **part de la variabilité de Y expliquée par X** dans le modèle linéaire.`,
      why: r`C’est l’indicateur de **pouvoir prédictif** que le manager comprend : « 64 % des variations des ventes s’expliquent par le budget pub ».`,
      how: r`Calcule $r$, mets au carré, convertis en %.`,
      realExample: r`$r=0{,}8$ ⇒ $R^2=0{,}64$ : 64 % de la variabilité de Y est expliquée par le modèle.`,
      mathExample: r`$R^2=0{,}975$ ⇒ 97,5 % de la variation de Y est expliquée par X : excellent pouvoir prédictif.`,
      misconceptions: ['Donner r quand on demande R².'],
    },
    {
      id: 'c4-reg',
      title: 'La régression linéaire simple y = aX + b',
      priority: 'B',
      simple: r`$$Y=aX+b+\varepsilon\qquad a=\frac{\operatorname{cov}(x,y)}{V(x)}=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}\qquad b=\bar y-a\bar x$$
- $a$ = **pente** : variation moyenne de Y quand X augmente d’une unité.
- $b$ = **constante** : valeur de Y quand X = 0.
- $\varepsilon$ = erreur (facteurs non expliqués).`,
      why: r`**Prédire** une valeur future (ventes attendues pour un budget donné).`,
      how: r`Qualité : $R^2$ (pouvoir de prédiction) et p-value de $a$ ($H_0:a=0$) : si p < 0,05, la relation est validée.`,
      realExample: r`$a=2$ : +2 unités de Y pour +1 unité de X.`,
      mathExample: r`X = 1…5, Y = 8, 10, 11, 14, 17 : $a=22/10=2{,}2$ ; $b=12-2{,}2\times3=5{,}4$ ⇒ $y=2{,}2x+5{,}4$.`,
      misconceptions: ['⚠️ Sur la SHARP (mode LINE), le modèle s’écrit y = a + bx : le « a » de la calculatrice est la CONSTANTE et le « b » la PENTE — l’inverse du cours.'],
      calc: {
        title: 'Régression en mode LINE',
        mode: 'STAT — régression linéaire : MODE puis 1 puis 1',
        steps: [
          { keys: ['MODE', '1', '1'], note: 'Mode STAT, modèle LINE (y = a + bx).' },
          { keys: ['x', '(x,y)', 'y', 'DATA'], note: 'Pour chaque couple, ex. 1 (x,y) 8 DATA, 2 (x,y) 10 DATA…' },
          { keys: ['stat:r', '='], note: 'coefficient de corrélation' },
          { keys: ['stat:b', '='], note: 'pente (= a du cours)' },
          { keys: ['stat:a', '='], note: 'constante (= b du cours)' },
        ],
        expected: 'r ≈ 0,984 ; pente 2,2 ; constante 5,4 (données du cours)',
        interpretation: 'Recopie avec les notations du cours : y = 2,2x + 5,4.',
      },
    },
    {
      id: 'c4-anova',
      title: 'ANOVA à un facteur',
      priority: 'B',
      simple: r`Compare les moyennes d’une variable **quantitative** entre **3 groupes ou plus** (facteur qualitatif).
$$H_0:\mu_1=\mu_2=\dots=\mu_k\qquad H_1:\text{au moins une moyenne diffère}$$`,
      why: r`Faire plusieurs tests t gonfle le risque d’erreur ; l’ANOVA teste tout en une fois.`,
      how: r`**Conditions** (à vérifier avant d’interpréter) : 1) indépendance ; 2) normalité dans chaque groupe (Kolmogorov-Smirnov / Shapiro-Wilk : p > 0,05) ; 3) homogénéité des variances (Levene : p > 0,05).

**Décision** : Sig. ANOVA < 0,05 ⇒ rejet de $H_0$ ⇒ tests **post-hoc** (Tukey, Duncan) pour savoir **quelles** moyennes diffèrent.`,
      realExample: r`Chiffre d’affaires selon le type de magasin A, B, C.`,
      mathExample: r`Levene p = 0,40 (OK) ; ANOVA Sig. = 0,003 < 0,05 ⇒ au moins un type de magasin diffère ; Tukey indique lesquels.`,
      misconceptions: ['Ici on VEUT une p-value de Levene > 0,05 (variances égales).', 'L’ANOVA ne dit pas quel groupe diffère : il faut le post-hoc.'],
    },
    {
      id: 'c4-adj',
      title: 'χ² d’ajustement vs χ² d’indépendance',
      priority: 'B',
      simple: r`| | Ajustement | Indépendance |
|---|---|---|
| Variables | 1 qualitative | 2 qualitatives |
| Objectif | comparer à une loi théorique | chercher une association |
| Effectif théorique | $E_i=Np_i$ | $E_{ij}=\frac{L\times C}{N}$ |
| ddl | $k-1-p$ | $(r-1)(c-1)$ |`,
      why: r`Même moteur ($\sum(O-E)^2/E$), deux questions différentes.`,
      how: r`Rejet de $H_0$ si $\chi^2_{calc}>\chi^2_{crit}$ (ou p < α). Condition : $E\ge5$ (regrouper des catégories si besoin).`,
      realExample: r`5 marques, choix uniforme ? $k=5$ ⇒ $ddl=4$ ⇒ critique 9,488.`,
      mathExample: r`Ne pas rejeter $H_0$ ne prouve pas que la loi est vraie.`,
      misconceptions: ['Utiliser (r − 1)(c − 1) pour un ajustement.'],
    },
  ],
  summary: [
    {
      title: '1. Choisir le bon modèle',
      priority: 'B',
      items: [
        { kind: 'compare', title: 'Matrice de diagnostic', text: '', table: { head: ['', 'Corrélation / régression', 'ANOVA', 'Khi-deux'], rows: [['Données', 'quanti → quanti', 'quali → quanti', 'quali → quali (ou 1 quali)'], ['Prérequis', 'linéarité, normalité', 'normalité, Levene > 0,05', 'indépendance, E ≥ 5'], ['H0', 'ρ = 0', 'μ₁ = … = μₖ', 'indépendance / suit la loi']] } },
        { kind: 'warn', title: 'Règle de sécurité', text: 'Ne jamais interpréter une p-value < 0,05 sans avoir vérifié les conditions d’application.' },
      ],
    },
    {
      title: '2. Corrélation & régression',
      priority: 'B',
      items: [
        { kind: 'def', title: 'r de Pearson', text: r`Sens et force de la relation **linéaire** ; $-1\le r\le1$ ; sans unité.` },
        { kind: 'key', title: 'R²', text: r`$R^2=r^2$ : part de la variabilité de Y expliquée par X.` },
        { kind: 'key', title: 'Droite des moindres carrés', text: r`$a=\frac{\operatorname{cov}(x,y)}{V(x)}$, $b=\bar y-a\bar x$.` },
        { kind: 'warn', title: 'Calculatrice', text: 'SHARP : y = a + bx (a = constante, b = pente).' },
        { kind: 'warn', title: 'Causalité', text: 'Une corrélation forte ne prouve pas une relation de cause à effet.' },
      ],
    },
    {
      title: '3. ANOVA',
      priority: 'B',
      items: [
        { kind: 'def', title: 'Objectif', text: 'Expliquer les variations d’une variable quantitative par un facteur qualitatif (≥ 3 groupes).' },
        { kind: 'memo', title: 'Checklist', text: 'Indépendance · normalité (KS / Shapiro, p > 0,05) · homogénéité (Levene, p > 0,05).' },
        { kind: 'key', title: 'Décision', text: 'Sig. < 0,05 ⇒ H1 : au moins une moyenne diffère ⇒ post-hoc Tukey / Duncan.' },
      ],
    },
  ],
  formulas: [
    {
      id: 'f4-r', name: 'Coefficient de corrélation de Pearson', priority: 'B', latex: r`r=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sqrt{\sum(x_i-\bar x)^2\sum(y_i-\bar y)^2}}`,
      symbols: [['r', 'entre −1 et 1']], when: 'Lien entre deux variables quantitatives.', conditions: 'Relation linéaire, variables quantitatives, normalité.',
      clues: '« mesurer l’intensité du lien », « nuage de points ».', example: r`$\frac{22}{\sqrt{10\times50}}\approx0{,}984$.`, mistakes: ['Oublier la racine au dénominateur.'],
    },
    {
      id: 'f4-r2', name: 'Coefficient de détermination', priority: 'B', latex: r`R^2=r^2`,
      symbols: [['R²', 'part de variance expliquée']], when: 'Qualité d’un modèle linéaire.', conditions: 'Régression simple avec constante.',
      clues: '« pouvoir explicatif », « qualité de l’ajustement ».', example: r`$0{,}8^2=0{,}64$.`, mistakes: ['Confondre r et R².'],
    },
    {
      id: 'f4-reg', name: 'Droite des moindres carrés', priority: 'B', latex: r`y=aX+b\qquad a=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}\qquad b=\bar y-a\bar x`,
      symbols: [['a', 'pente'], ['b', 'constante']], when: 'Prédire Y à partir de X.', conditions: 'Lien linéaire.',
      clues: '« prévoir », « estimer la droite de régression ».', example: r`$a=2{,}2$, $b=5{,}4$.`, mistakes: ['Inverser a et b de la calculatrice.'],
    },
    {
      id: 'f4-anova', name: 'Hypothèses de l’ANOVA', priority: 'B', latex: r`H_0:\mu_1=\mu_2=\dots=\mu_k\qquad H_1:\exists\, i\neq j,\ \mu_i\neq\mu_j`,
      symbols: [['k', 'nombre de groupes']], when: 'Plus de 2 groupes.', conditions: 'Normalité, indépendance, homogénéité des variances.',
      clues: '« comparer les 3 magasins / régions / plateformes ».', example: 'Sig. = 0,003 ⇒ rejet de H0.', mistakes: ['Conclure quel groupe diffère sans post-hoc.'],
    },
  ],
  practice: {
    title: 'Budget publicitaire et ventes',
    context: r`*(Exercice d’entraînement généré par StatLab — pas un exercice du professeur.)*

Sur 5 semaines, une entreprise relève son budget publicitaire $X$ (en milliers de DT) et ses ventes $Y$ (en milliers d’unités) :

| X | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Y | 3 | 5 | 6 | 8 | 8 |`,
    questions: [
      {
        id: 'p4-1', concept: 'c4-r', prompt: 'Calcule le coefficient de corrélation r (3 décimales).', hint: 'x̄ = 3, ȳ = 6 ; Σ(dx·dy) = 13 ; Σdx² = 10 ; Σdy² = 18.', answer: { type: 'number', value: 0.969, tol: 0.003 },
        correction: {
          asked: 'Le coefficient de Pearson.', recognize: 'Deux variables quantitatives.', formula: r`$r=\frac{\sum dx\,dy}{\sqrt{\sum dx^2\sum dy^2}}$`, substitution: r`$\frac{13}{\sqrt{10\times18}}$`,
          steps: ['dx = −2, −1, 0, 1, 2 ; dy = −3, −1, 0, 2, 2', 'Σdx·dy = 6 + 1 + 0 + 2 + 4 = 13', 'Σdx² = 10 ; Σdy² = 9 + 1 + 0 + 4 + 4 = 18', 'r = 13/√180 = 13/13,416 = 0,969'], result: 'r ≈ 0,969', exam: r`$r=\frac{13}{\sqrt{10\times18}}\approx0{,}969$ : relation linéaire positive très forte.`, mistakes: ['Oublier la racine.'],
          calc: { mode: 'STAT LINE : MODE 1 1', steps: [{ keys: ['MODE', '1', '1'] }, { keys: ['1', '(x,y)', '3', 'DATA'], note: 'idem pour (2;5) (3;6) (4;8) (5;8)' }, { keys: ['stat:r', '='] }], expected: '0,968932…', interpretation: 'Très forte corrélation positive.' },
        },
      },
      {
        id: 'p4-2', concept: 'c4-r2', prompt: 'Donne R² (3 décimales).', hint: 'r².', answer: { type: 'number', value: 0.939, tol: 0.003 },
        correction: { asked: 'Le coefficient de détermination.', recognize: '« part expliquée ».', formula: '$R^2=r^2$', substitution: '$0{,}969^2$', steps: ['13²/180 = 169/180 = 0,939'], result: 'R² ≈ 0,939', exam: r`$R^2=r^2=\frac{169}{180}\approx0{,}939$ : environ 93,9 % de la variabilité des ventes est expliquée par le budget publicitaire.`, mistakes: ['Laisser r.'] },
      },
      {
        id: 'p4-3', concept: 'c4-reg', prompt: 'Calcule la pente a de la droite y = aX + b.', hint: 'a = Σdx·dy / Σdx².', answer: { type: 'number', value: 1.3, tol: 0.001 },
        correction: { asked: 'La pente.', recognize: '« droite de régression ».', formula: r`$a=\frac{\sum dx\,dy}{\sum dx^2}$`, substitution: '13/10', steps: ['13/10 = 1,3'], result: 'a = 1,3', exam: r`$a=\frac{13}{10}=1{,}3$ : +1 000 DT de budget ⇒ +1,3 millier d’unités vendues en moyenne.`, mistakes: ['Lire le « a » de la SHARP (c’est la constante).'] },
      },
      {
        id: 'p4-4', concept: 'c4-reg', prompt: 'Calcule la constante b.', hint: 'b = ȳ − a x̄.', answer: { type: 'number', value: 2.1, tol: 0.001 },
        correction: { asked: 'La constante.', recognize: 'Suite de la question précédente.', formula: r`$b=\bar y-a\bar x$`, substitution: r`$6-1{,}3\times3$`, steps: ['1,3 × 3 = 3,9', '6 − 3,9 = 2,1'], result: 'b = 2,1 ⇒ y = 1,3x + 2,1', exam: r`$b=\bar y-a\bar x=6-1{,}3\times3=2{,}1$ ; droite : $y=1{,}3x+2{,}1$.`, mistakes: ['Calculer ȳ − x̄.'] },
      },
      {
        id: 'p4-5', concept: 'c4-reg', prompt: 'Prévois les ventes pour un budget de 6 milliers de DT.', hint: 'Remplace x = 6.', answer: { type: 'number', value: 9.9, tol: 0.001 },
        correction: { asked: 'Une prévision.', recognize: '« prévoir ».', formula: '$y=1{,}3x+2{,}1$', substitution: '1,3 × 6 + 2,1', steps: ['7,8 + 2,1 = 9,9'], result: '9,9 milliers d’unités', exam: r`$\hat y=1{,}3\times6+2{,}1=9{,}9$ milliers d’unités.`, mistakes: ['Oublier b.'] },
      },
      {
        id: 'p4-6', concept: 'c4-anova', prompt: 'ANOVA (CA selon 3 régions) : Levene Sig. = 0,40 ; ANOVA Sig. = 0,003. Que conclure ?', hint: 'Conditions OK ? puis Sig. vs 0,05.',
        answer: { type: 'choice', options: ['Les variances sont inégales, l’ANOVA est invalide', 'Au moins une région a un CA moyen différent ; faire un post-hoc', 'Les 3 régions ont le même CA moyen'], correct: 1 },
        correction: { asked: 'Interpréter une ANOVA.', recognize: 'Levene > 0,05 ⇒ homogénéité OK ; Sig. < 0,05 ⇒ rejet.', formula: '—', substitution: '0,40 > 0,05 ; 0,003 < 0,05', steps: ['Homogénéité vérifiée', 'Rejet de H0', 'Post-hoc (Tukey) pour localiser'], result: 'Au moins une moyenne diffère', exam: 'Levene (0,40 > 0,05) : variances homogènes. Sig. ANOVA = 0,003 < 0,05 : on rejette H0, au moins une région a un CA moyen différent ; un test post-hoc (Tukey) permet d’identifier lesquelles.', mistakes: ['Interpréter Levene comme le résultat de l’ANOVA.'] },
      },
      {
        id: 'p4-7', concept: 'c4-adj', prompt: '100 clients choisissent parmi 5 marques : 30, 25, 15, 20, 10. Calcule le χ² d’ajustement à la loi uniforme.', hint: 'E = 20 pour chaque marque.', answer: { type: 'number', value: 12.5, tol: 0.01 },
        correction: { asked: 'χ² d’ajustement.', recognize: '1 variable qualitative + loi uniforme.', formula: r`$\chi^2=\sum\frac{(O_i-E_i)^2}{E_i}$, $E_i=Np_i$`, substitution: r`$\frac{100+25+25+0+100}{20}$`, steps: ['E = 100 × 1/5 = 20', 'Écarts² : 100, 25, 25, 0, 100 ⇒ 250', '250/20 = 12,5', 'ddl = 5 − 1 = 4 ; critique 9,488 ; 12,5 > 9,488 ⇒ rejet'], result: 'χ² = 12,5 ⇒ choix non uniforme', exam: r`$\chi^2=\frac{250}{20}=12{,}5>\chi^2_{0,05;4}=9{,}488$ : on rejette $H_0$, le choix des marques n’est pas uniforme au seuil de 5 %.`, mistakes: ['ddl = (r − 1)(c − 1).'] },
      },
    ],
  },
}
