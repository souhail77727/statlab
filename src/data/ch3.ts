import type { Chapter } from './types'

const r = String.raw

export const ch3: Chapter = {
  id: 'ch3',
  number: 3,
  title: 'Tests d’hypothèses',
  short: 'Tests',
  description:
    'La démarche en 5 étapes, test Z et t sur une moyenne, test du χ² d’indépendance, comparaison de deux moyennes (indépendantes / appariées) avec lecture SPSS, test sur une variance.',
  sourceFiles: ['chapitre 3.pdf', 'chapitre 1 (tests χ² et Student)', 'Solution khi deux.pdf', 'dsstat.docx (DS)'],
  concepts: [
    {
      id: 'c3-logic',
      title: 'La logique d’un test : H0, H1, α, p-value',
      priority: 'A',
      simple: r`Un test répond à : « la différence observée est-elle **réelle** ou due au **hasard** de l’échantillonnage ? »

- $H_0$ (hypothèse nulle) : **rien ne change**, pas de différence, pas de lien (contient toujours l’égalité).
- $H_1$ (alternative) : l’effet que le métier cherche.
- $\alpha$ (seuil, souvent 5 %) : le risque accepté de rejeter $H_0$ à tort.
- **p-value** : la probabilité d’observer des données aussi extrêmes **si $H_0$ était vraie**.`,
      why: r`Les moyennes de deux groupes sont **toujours** un peu différentes. Le test dit si l’écart est assez grand pour ne pas être un hasard.`,
      how: r`**Règle d’or** : p-value $<\alpha$ ⇒ on **rejette** $H_0$ (significatif). p-value $\ge\alpha$ ⇒ on **ne rejette pas** $H_0$.

Équivalent avec la valeur critique : $|stat_{obs}|>$ valeur critique ⇒ rejet.`,
      realExample: r`DS : p-value = 0,864 > 0,05 ⇒ on ne rejette pas $H_0$ : pas de différence significative de stress selon le genre.`,
      mathExample: r`Bilatéral : $H_1:\mu\neq\mu_0$. Unilatéral : $H_1:\mu>\mu_0$ ou $\mu<\mu_0$. En l’absence de direction claire dans la question ⇒ **bilatéral**.`,
      derja: 'p-value sghira (<0,05) → nrafdhou H0, fama farq 7a9i9i. p-value kbira → ma nrafdhouch, el farq ynajjem ykoun s-sodfa.',
      terms: [['seuil de signification', 'α, souvent 5 %'], ['région critique', 'zone de rejet de H0'], ['significatif', 'H0 rejetée au seuil α']],
      misconceptions: ['« On accepte H0 » : on dit « on ne rejette pas H0 » (on n’a pas prouvé qu’elle est vraie).', 'Un résultat significatif ne prouve pas une relation de cause à effet.'],
      visual: 'normal-alpha',
    },
    {
      id: 'c3-errors',
      title: 'Erreurs de type I et II, puissance',
      priority: 'B',
      simple: r`| | Ne pas rejeter H0 | Rejeter H0 |
|---|---|---|
| H0 vraie | ✔ bonne décision | **Erreur de type I** ($\alpha$) — faux positif |
| H0 fausse | **Erreur de type II** ($\beta$) — faux négatif | ✔ puissance $1-\beta$ |`,
      why: r`En entreprise : type I = lancer une campagne inefficace ; type II = rater une vraie opportunité.`,
      how: r`$\alpha$ est fixé à l’avance par l’analyste. La puissance $1-\beta$ = capacité à détecter un effet réel (augmente avec $n$).`,
      realExample: r`Conclure qu’un nouveau design augmente la conversion alors que non ⇒ erreur de type I.`,
      mathExample: r`$\alpha=5\%$ ⇒ 5 % de risque de rejeter $H_0$ alors qu’elle est vraie.`,
      misconceptions: ['Confondre α (type I) et β (type II).'],
    },
    {
      id: 'c3-steps',
      title: 'La démarche en 5 étapes (à recopier dans chaque copie)',
      priority: 'A',
      simple: r`1. **Hypothèses** $H_0$ / $H_1$ (+ bilatéral ou unilatéral).
2. **Seuil** $\alpha$ et **conditions** (taille de $n$, σ connu ?, normalité, effectifs).
3. **Statistique de test** et **loi** sous $H_0$ (Z, t, χ²) avec ses ddl.
4. **Valeur critique** (table) ou p-value ⇒ **règle de décision**.
5. **Décision** + **conclusion dans le contexte**.`,
      why: r`Le barème récompense chaque étape. Même si un calcul est faux, des hypothèses correctes et une conclusion cohérente rapportent des points.`,
      how: r`Phrase de conclusion type : « Au seuil de 5 %, on (ne) rejette (pas) $H_0$ : [phrase métier]. »`,
      realExample: r`Exemple du cours (salaires) : $Z=1{,}78\in[-1{,}96;1{,}96]$ ⇒ on ne rejette pas $H_0$ ; les données sont compatibles avec l’affirmation de la société.`,
      mathExample: r`Panier moyen ($n=10$) : $H_0:\mu=50$, $W\sim t(9)$, valeurs critiques $\pm2{,}262$.`,
      misconceptions: ['Oublier la conclusion « métier » : c’est elle qu’on attend en BI.'],
    },
    {
      id: 'c3-mean',
      title: 'Test sur une moyenne (Z ou t)',
      priority: 'A',
      simple: r`On compare la moyenne observée $\bar x$ à une valeur de référence $\mu_0$ :
$$Z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}\ (\sigma\text{ connu ou }n\ge30)\qquad T=\frac{\bar x-\mu_0}{s/\sqrt n}\sim t(n-1)\ (n<30)$$`,
      why: r`« Le panier moyen a-t-il changé après la campagne ? », « le salaire moyen annoncé (49 738 €) est-il crédible ? »`,
      how: r`Même arbre que pour les IC : $n\ge30$ ⇒ Z ; $n<30$ et σ inconnu ⇒ Student $n-1$ ddl. Bilatéral 5 % : $\pm1{,}96$ (Z) ou $\pm t_{n-1;0,975}$.`,
      realExample: r`Salaire : $Z=\frac{50200-49738}{1560/\sqrt{36}}=\frac{462}{260}\approx1{,}78<1{,}96$ ⇒ non-rejet.`,
      mathExample: r`Panier : $T=\frac{47{,}5-50}{7/\sqrt{10}}\approx-1{,}13$ ; $|{-1{,}13}|<2{,}262$ ⇒ non-rejet.`,
      misconceptions: ['Comparer T (signé) à la valeur critique sans valeur absolue en bilatéral.'],
      visual: 'student',
    },
    {
      id: 'c3-chi2',
      title: 'Test du χ² d’indépendance',
      priority: 'A',
      simple: r`Deux variables **qualitatives** (sexe × achat, canal × satisfaction). On compare les effectifs **observés** $O$ aux effectifs **théoriques** $E$ qu’on aurait s’il n’y avait **aucun lien** :
$$E=\frac{\text{total ligne}\times\text{total colonne}}{\text{total général}}\qquad \chi^2=\sum\frac{(O-E)^2}{E}\qquad ddl=(r-1)(c-1)$$`,
      why: r`Si les variables sont indépendantes, $O\approx E$ et $\chi^2$ est petit. Un grand $\chi^2$ ⇒ les écarts sont trop grands pour le hasard ⇒ lien.`,
      how: r`1. $H_0$ : indépendantes ; $H_1$ : liées. 2. Tableau des $E$. 3. Contributions $(O-E)^2/E$ case par case. 4. Somme. 5. Comparer à $\chi^2_{\alpha;ddl}$ (3,841 pour 1 ddl à 5 %). 6. Conclusion.`,
      realExample: r`Boutique : $\chi^2=0{,}714+1{,}667+0{,}714+1{,}667=4{,}762>3{,}841$ ⇒ lien significatif entre sexe et achat (les femmes achètent davantage : 80 % contre 60 %).`,
      mathExample: r`Condition : tous les effectifs théoriques $E\ge5$.`,
      derja: 'Nqarnou chnowa chfna (O) m3a chnowa kona ntsanew (E) ken ma famech 3ala9a.',
      misconceptions: ['Calculer E avec les effectifs observés de la case.', 'ddl = r × c au lieu de (r − 1)(c − 1).', 'Oublier de mettre au carré (O − E).'],
      visual: 'chi2',
    },
    {
      id: 'c3-two',
      title: 'Comparer deux moyennes : indépendants vs appariés',
      priority: 'A',
      simple: r`**Question-clé** : les observations des deux groupes ont-elles un lien individuel ?

- **Non** ⇒ échantillons **indépendants** (clients du site A vs clients du site B ; hommes vs femmes) ⇒ test t de Student indépendant, $ddl=n_1+n_2-2$.
- **Oui** ⇒ échantillons **appariés** (mêmes clients avant / après) ⇒ test t apparié sur les différences $d_i$, $ddl=n-1$.`,
      why: r`Le DS demandait exactement cette distinction (question 10) et la lecture du tableau SPSS « Independent Samples Test ».`,
      how: r`**Indépendants** : $s_p^2=\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$, $t=\frac{\bar x_1-\bar x_2}{s_p\sqrt{\frac1{n_1}+\frac1{n_2}}}$.

**Appariés** : $d_i=x_{après}-x_{avant}$, $t=\frac{\bar d}{s_d/\sqrt n}$, $H_0:\mu_d=0$.`,
      realExample: r`Stress selon le genre (DS) : indépendants. Régime alimentaire, poids avant / après sur 16 patients (cours) : appariés.`,
      mathExample: r`Satisfaction de 3 clients : avant 6, 7, 5 ; après 8, 7, 9 ⇒ $d=+2, 0, +4$.`,
      misconceptions: ['Utiliser un test indépendant pour des mesures avant / après sur les mêmes personnes.'],
    },
    {
      id: 'c3-spss',
      title: 'Lire une sortie SPSS (test t indépendant)',
      priority: 'A',
      simple: r`Le tableau **Independent Samples Test** a 2 lignes : « Hypothèse de variances égales » et « Hypothèse de variances inégales ».

1. **Levene** : $H_0$ variances égales. Sig. Levene $>0{,}05$ ⇒ variances égales ⇒ **ligne 1**. Sig. $\le0{,}05$ ⇒ **ligne 2**.
2. Sur la bonne ligne, lis **t**, **ddl** et **Sig. (bilatérale)** = p-value.
3. p-value $<0{,}05$ ⇒ différence significative.`,
      why: r`C’est ce qu’on t’a demandé au DS et dans l’application « plateformes A et B » du cours.`,
      how: r`Procédure : Analyse → Comparer les moyennes → Test T pour échantillons indépendants → variable à tester = la quantitative, variable de regroupement = la qualitative → Définir les groupes (1 et 2) → OK.`,
      realExample: r`DS : Levene Sig. = 0,997 > 0,05 ⇒ ligne 1 ; t = 0,172 ; ddl = 118 ; p = 0,864 > 0,05 ⇒ non significatif.`,
      mathExample: r`Plateformes A/B (cours) : Levene 0,538 ⇒ ligne 1 ; t = 3,992 ; ddl = 28 ; p = 0,0004 < 0,05 ⇒ significatif.`,
      derja: 'Levene houwa el bawwab : ykoullek ama star t9ra. Ba3d tchouf Sig. (bilatérale).',
      misconceptions: ['Prendre la Sig. de Levene comme p-value du test t.', 'Lire la ligne 2 alors que Levene n’est pas significatif.'],
    },
    {
      id: 'c3-var',
      title: 'Test sur une variance (χ²)',
      priority: 'B',
      simple: r`$$\chi^2=\frac{\sum(x_i-\bar x)^2}{\sigma_0^2}=\frac{(n-1)s^2}{\sigma_0^2}\sim\chi^2(n-1)$$`,
      why: r`Contrôler une variabilité (qualité, dextérité, délais).`,
      how: r`Unilatéral à droite ($H_1:\sigma^2>\sigma_0^2$) : rejet si $\chi^2>\chi^2_{\alpha;n-1}$.`,
      realExample: r`Cours : $\chi^2=2952/144=20{,}5<30{,}1435$ ($\chi^2_{0,05;19}$) ⇒ on ne rejette pas $H_0:\sigma^2=144$.`,
      mathExample: r`Bilatéral : rejet si $\chi^2>\chi^2_{\alpha/2}$ ou $\chi^2<\chi^2_{1-\alpha/2}$.`,
      misconceptions: ['Diviser par σ₀ au lieu de σ₀².'],
    },
    {
      id: 'c3-choose',
      title: 'Quel test choisir ?',
      priority: 'A',
      simple: r`| Situation | Variables | Test |
|---|---|---|
| Une moyenne vs une référence | 1 quanti | Z ou t (1 échantillon) |
| 2 groupes indépendants | quanti × quali (2 modalités) | t indépendant |
| Mêmes individus avant / après | quanti mesurée 2 fois | t apparié |
| Plus de 2 groupes | quanti × quali (≥ 3) | ANOVA |
| Lien entre 2 variables qualitatives | quali × quali | χ² d’indépendance |
| Deux proportions | quali | Z de proportions ou χ² |`,
      why: r`La première question d’un exercice d’examen est souvent : « déterminer le type de test approprié ».`,
      how: r`Identifie les variables (quanti / quali) et le nombre de groupes, puis lis le tableau.`,
      realExample: r`Stress (quanti) selon le genre (quali, 2 groupes) ⇒ t de Student pour échantillons indépendants.`,
      mathExample: r`Satisfaction (oui / non) × canal (web / app) ⇒ χ² d’indépendance.`,
      misconceptions: ['Utiliser un t pour 3 groupes (c’est l’ANOVA).'],
      visual: 'decision-tree',
    },
  ],
  summary: [
    {
      title: '1. Le cadre',
      priority: 'A',
      items: [
        { kind: 'def', title: 'H0 / H1', text: r`$H_0$ : situation de référence (égalité, pas de lien). $H_1$ : l’effet recherché (≠, >, <).` },
        { kind: 'def', title: 'p-value', text: 'Probabilité d’observer ces données si H0 était vraie.' },
        { kind: 'key', title: 'Règle de décision', text: r`p-value $<\alpha$ ⇒ rejet de $H_0$ (significatif) ; p-value $\ge\alpha$ ⇒ non-rejet.` },
        { kind: 'compare', title: 'Erreurs', text: '', table: { head: ['', 'Ne pas rejeter H0', 'Rejeter H0'], rows: [['H0 vraie', '✔', 'Type I (α)'], ['H0 fausse', 'Type II (β)', '✔ puissance 1 − β']] } },
        { kind: 'memo', title: '5 étapes', text: 'Hypothèses → seuil & conditions → statistique & loi → valeur critique / p-value → décision + conclusion métier.' },
      ],
    },
    {
      title: '2. Les tests à connaître',
      priority: 'A',
      items: [
        {
          kind: 'compare', title: 'Formules & ddl', text: '',
          table: {
            head: ['Test', 'Statistique', 'Loi sous H0'],
            rows: [
              ['Z une moyenne', r`$\frac{\bar x-\mu_0}{\sigma/\sqrt n}$`, 'N(0,1)'],
              ['t une moyenne', r`$\frac{\bar x-\mu_0}{s/\sqrt n}$`, 't(n − 1)'],
              ['t indépendant', r`$\frac{\bar x_1-\bar x_2}{s_p\sqrt{1/n_1+1/n_2}}$`, 't(n₁ + n₂ − 2)'],
              ['t apparié', r`$\frac{\bar d}{s_d/\sqrt n}$`, 't(n − 1)'],
              ['χ² indépendance', r`$\sum\frac{(O-E)^2}{E}$`, 'χ²((r − 1)(c − 1))'],
              ['χ² variance', r`$\frac{(n-1)s^2}{\sigma_0^2}$`, 'χ²(n − 1)'],
            ],
          },
        },
        { kind: 'memo', title: 'Valeurs critiques fréquentes (5 %)', text: r`Z bilatéral ±1,96 ; Z unilatéral 1,645 ; $t_9=2{,}262$ ; $t_{118}\approx1{,}980$ ; $\chi^2_1=3{,}841$ ; $\chi^2_4=9{,}488$ ; $\chi^2_{19}=30{,}1435$.` },
      ],
    },
    {
      title: '3. SPSS',
      priority: 'A',
      items: [
        { kind: 'key', title: 'Levene d’abord', text: 'Sig. Levene > 0,05 ⇒ « variances égales » (ligne 1) ; sinon ligne 2.' },
        { kind: 'key', title: 'Puis la p-value', text: 'Sig. (bilatérale) de la bonne ligne vs 0,05.' },
        { kind: 'warn', title: 'Piège', text: 'La Sig. de Levene n’est PAS la p-value du test t.' },
        { kind: 'compare', title: 'Indépendants vs appariés', text: '', table: { head: ['Critère', 'Appariés', 'Indépendants'], rows: [['Lien', 'chaque observation correspond à une autre', 'aucun lien direct'], ['Exemple', 'mêmes clients avant / après', 'site A vs site B'], ['Analyse', 'moyenne des différences d̄', 'différence x̄₁ − x̄₂'], ['ddl', 'n − 1', 'n₁ + n₂ − 2']] } },
      ],
    },
  ],
  formulas: [
    {
      id: 'f3-z', name: 'Test Z sur une moyenne', priority: 'A', latex: r`Z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}`,
      symbols: [[r`\mu_0`, 'valeur de référence de H0'], [r`\sigma`, 'écart-type connu (ou s si n ≥ 30)']], when: 'Comparer une moyenne à une référence, grand n ou σ connu.', conditions: 'n ≥ 30 ou σ connu.',
      clues: '« d’après une société conseil, le salaire moyen serait de … », « 36 entreprises ».', example: r`$\frac{462}{260}=1{,}78$.`, mistakes: ['Oublier √n.'], confuseWith: 'f3-t1',
    },
    {
      id: 'f3-t1', name: 'Test t sur une moyenne', priority: 'A', latex: r`T=\frac{\bar x-\mu_0}{s/\sqrt n}\sim t(n-1)`,
      symbols: [['s', 'écart-type corrigé'], ['n − 1', 'ddl']], when: 'Petit échantillon, σ inconnu.', conditions: 'Population normale.',
      clues: '« n = 10 clients », « au seuil de 5 % peut-on affirmer que … a changé ».', example: r`$\frac{47{,}5-50}{7/\sqrt{10}}=-1{,}13$.`, mistakes: ['ddl = n.'], confuseWith: 'f3-z',
    },
    {
      id: 'f3-chi2', name: 'χ² d’indépendance', priority: 'A', latex: r`E_{ij}=\frac{L_i\times C_j}{N}\qquad \chi^2=\sum\frac{(O-E)^2}{E}\qquad ddl=(r-1)(c-1)`,
      symbols: [['O', 'effectif observé'], ['E', 'effectif théorique'], [r`L_i, C_j`, 'totaux de ligne et de colonne'], ['r, c', 'nombre de lignes et de colonnes']], when: 'Lien entre deux variables qualitatives (tableau de contingence).', conditions: 'Tous les E ≥ 5.',
      clues: '« le fait d’acheter dépend-il du sexe ? », « la satisfaction est-elle liée au canal ? ».', example: r`$\frac{(30-35)^2}{35}=0{,}714$.`, mistakes: ['Utiliser les totaux de la mauvaise ligne.', 'Oublier une case.'], confuseWith: 'f3-adj',
    },
    {
      id: 'f3-adj', name: 'χ² d’ajustement (1 variable)', priority: 'B', latex: r`E_i=Np_i\qquad \chi^2=\sum\frac{(O_i-E_i)^2}{E_i}\qquad ddl=k-1-p`,
      symbols: [['k', 'nombre de catégories'], ['p', 'paramètres estimés (0 si aucun)']], when: 'Comparer une répartition à une loi théorique (uniforme…).', conditions: 'E ≥ 5.',
      clues: '« le choix de 5 marques est-il uniforme ? ».', example: r`$k=5$ ⇒ $ddl=4$, critique 9,488.`, mistakes: ['Confondre avec les ddl de l’indépendance.'], confuseWith: 'f3-chi2',
    },
    {
      id: 'f3-tind', name: 't de Student — échantillons indépendants', priority: 'A', latex: r`s_p^2=\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}\qquad t=\frac{\bar x_1-\bar x_2}{s_p\sqrt{\frac1{n_1}+\frac1{n_2}}}`,
      symbols: [[r`s_p^2`, 'variance groupée'], [r`n_1+n_2-2`, 'ddl']], when: 'Comparer la moyenne d’une variable quantitative entre 2 groupes différents.', conditions: 'Normalité, indépendance, variances égales (Levene).',
      clues: '« comparer selon le genre », « plateforme A vs B », « variable de regroupement ».', example: 'DS : ddl = 51 + 69 − 2 = 118.', mistakes: ['ddl = n − 1.'], confuseWith: 'f3-tpair',
    },
    {
      id: 'f3-tpair', name: 't de Student — appariés', priority: 'A', latex: r`d_i=x_{i,\text{après}}-x_{i,\text{avant}}\qquad t=\frac{\bar d}{s_d/\sqrt n}\sim t(n-1)`,
      symbols: [[r`\bar d`, 'moyenne des différences'], [r`s_d`, 'écart-type des différences'], ['n', 'nombre de paires']], when: 'Mêmes individus mesurés deux fois.', conditions: 'Différences normales.',
      clues: '« avant et après », « mêmes patients », « deux périodes ».', example: r`$d=2,0,4$ ⇒ $\bar d=2$.`, mistakes: ['Traiter comme deux groupes indépendants.'], confuseWith: 'f3-tind',
    },
    {
      id: 'f3-var', name: 'Test χ² sur une variance', priority: 'B', latex: r`\chi^2=\frac{(n-1)s^2}{\sigma_0^2}=\frac{\sum(x_i-\bar x)^2}{\sigma_0^2}\sim\chi^2(n-1)`,
      symbols: [[r`\sigma_0^2`, 'variance de référence']], when: 'Tester une dispersion.', conditions: 'Population normale.',
      clues: '« la variabilité n’excède pas 144 ».', example: r`$2952/144=20{,}5$.`, mistakes: ['Diviser par σ₀.'],
    },
    {
      id: 'f3-rule', name: 'Règles de décision', priority: 'A', latex: r`\text{bilatéral : rejet si }|Z|>z_{\alpha/2}\qquad \text{droite : }Z>z_\alpha\qquad \text{gauche : }Z<-z_\alpha`,
      symbols: [[r`z_{\alpha/2}`, '1,96 à 5 %'], [r`z_\alpha`, '1,645 à 5 %']], when: 'Après le calcul de la statistique.', conditions: 'Choisir uni / bilatéral selon H1.',
      clues: '« a changé » ⇒ bilatéral ; « augmente », « réduit » ⇒ unilatéral.', example: r`$|1{,}78|<1{,}96$ ⇒ non-rejet.`, mistakes: ['Oublier la valeur absolue.'],
    },
  ],
  practice: {
    title: 'Mini-étude e-commerce',
    context: r`*(Exercice d’entraînement généré par StatLab — pas un exercice du professeur.)*

Une boutique en ligne mène plusieurs analyses au seuil $\alpha=5\%$.`,
    questions: [
      {
        id: 'p3-1', concept: 'c3-mean', prompt: r`Le temps de réponse du service client devait être de $\mu_0=48$ h. Sur $n=16$ tickets : $\bar x=52$ h, $s=8$ h (population normale). Calcule la statistique de test.`, hint: r`$T=\frac{\bar x-\mu_0}{s/\sqrt n}$.`, answer: { type: 'number', value: 2, tol: 0.005 },
        correction: { asked: 'Statistique t d’un test sur une moyenne.', recognize: 'n = 16 < 30, σ inconnu ⇒ Student.', formula: r`$T=\frac{\bar x-\mu_0}{s/\sqrt n}$`, substitution: r`$\frac{52-48}{8/\sqrt{16}}$`, steps: ['8/4 = 2', '(52 − 48)/2 = 2'], result: 'T = 2', exam: r`$T_{obs}=\frac{52-48}{8/\sqrt{16}}=2$ ; sous $H_0$, $T\sim t(15)$.`, mistakes: ['Diviser par 8/16.'] },
      },
      {
        id: 'p3-2', concept: 'c3-mean', prompt: 'Test bilatéral : quelle décision ? (t₀,₉₇₅;₁₅ = 2,131)', hint: 'Compare |T| à 2,131.',
        answer: { type: 'choice', options: ['On rejette H0 : le délai a changé', 'On ne rejette pas H0 : pas de changement significatif'], correct: 1 },
        correction: { asked: 'La décision.', recognize: 'Bilatéral ⇒ |T| vs t critique.', formula: r`rejet si $|T|>t_{15;0,975}$`, substitution: '|2| vs 2,131', steps: ['2 < 2,131'], result: 'Non-rejet de H0', exam: r`$|T_{obs}|=2<2{,}131$ : au seuil de 5 %, on ne rejette pas $H_0$ ; l’écart de 4 h n’est pas statistiquement significatif.`, mistakes: ['Conclure « H0 est vraie ».'] },
      },
      {
        id: 'p3-3', concept: 'c3-chi2', prompt: r`Achat (oui / non) selon le canal. Web : 45 oui, 55 non. Application : 60 oui, 40 non. Calcule l’effectif théorique « Web – oui ».`, hint: 'Total ligne Web (100) × total colonne Oui (105) / 200.', answer: { type: 'number', value: 52.5, tol: 0.01 },
        correction: { asked: 'Effectif théorique sous indépendance.', recognize: 'Tableau de contingence 2×2.', formula: r`$E=\frac{L\times C}{N}$`, substitution: r`$\frac{100\times105}{200}$`, steps: ['Total Oui = 45 + 60 = 105', '100 × 105/200 = 52,5'], result: 'E = 52,5 (et 47,5 pour « non »)', exam: r`$E_{\text{Web,oui}}=\frac{100\times105}{200}=52{,}5$.`, mistakes: ['Utiliser 45 au lieu des totaux.'] },
      },
      {
        id: 'p3-4', concept: 'c3-chi2', prompt: r`Calcule $\chi^2$ (3 décimales).`, hint: 'Quatre contributions (O − E)²/E avec E = 52,5 ou 47,5.', answer: { type: 'number', value: 4.511, tol: 0.005 },
        correction: {
          asked: 'La statistique du χ².', recognize: 'Somme des contributions.', formula: r`$\chi^2=\sum\frac{(O-E)^2}{E}$`, substitution: r`$\frac{(45-52{,}5)^2}{52{,}5}+\frac{(55-47{,}5)^2}{47{,}5}+\frac{(60-52{,}5)^2}{52{,}5}+\frac{(40-47{,}5)^2}{47{,}5}$`,
          steps: ['(±7,5)² = 56,25 pour chaque case', '56,25/52,5 = 1,0714 (×2)', '56,25/47,5 = 1,1842 (×2)', 'χ² = 2,1429 + 2,3684 = 4,511'], result: 'χ² ≈ 4,511', exam: r`$\chi^2=2\times\frac{56{,}25}{52{,}5}+2\times\frac{56{,}25}{47{,}5}\approx4{,}511$.`, mistakes: ['Oublier une case.'],
          calc: { mode: 'NORMAL', steps: [{ keys: ['2', '×', '56.25', '÷', '52.5', '+', '2', '×', '56.25', '÷', '47.5', '='] }], expected: '4,511278…', interpretation: 'Valeur calculée du χ².' },
        },
      },
      {
        id: 'p3-5', concept: 'c3-chi2', prompt: 'Conclusion au seuil de 5 % ?', hint: 'ddl = (2 − 1)(2 − 1) = 1 ; critique 3,841.',
        answer: { type: 'choice', options: ['Rejet de H0 : achat et canal sont liés', 'Non-rejet de H0 : indépendance'], correct: 0 },
        correction: { asked: 'La décision du χ².', recognize: 'Comparer χ² calculé et χ² critique.', formula: r`rejet si $\chi^2>\chi^2_{0,05;1}$`, substitution: '4,511 vs 3,841', steps: ['ddl = 1', '4,511 > 3,841'], result: 'Rejet de H0', exam: r`$ddl=(2-1)(2-1)=1$, $\chi^2_{crit}=3{,}841$. Comme $4{,}511>3{,}841$, on rejette $H_0$ : il existe un lien significatif entre le canal et l’achat au seuil de 5 % (l’application convertit mieux : 60 % contre 45 %).`, mistakes: ['Lire la table avec 4 ddl.'] },
      },
      {
        id: 'p3-6', concept: 'c3-spss', prompt: 'Sortie SPSS (panier selon le sexe) : Levene Sig. = 0,021. Ligne 1 : t = 2,61, Sig. = 0,011. Ligne 2 : t = 2,45, Sig. = 0,017. Quelle p-value retenir ?', hint: 'Levene ≤ 0,05 ⇒ variances non égales.',
        answer: { type: 'choice', options: ['0,021', '0,011', '0,017'], correct: 2 },
        correction: { asked: 'Choisir la bonne ligne SPSS.', recognize: 'Levene significatif.', formula: '—', substitution: 'Levene 0,021 ≤ 0,05', steps: ['Variances non égales ⇒ ligne 2', 'p-value = 0,017 < 0,05 ⇒ rejet de H0'], result: 'p = 0,017 ⇒ différence significative', exam: 'Le test de Levene est significatif (0,021 < 0,05) : les variances ne sont pas égales, on lit la ligne « variances inégales ». p-value = 0,017 < 0,05 : on rejette H0, le panier moyen diffère significativement selon le sexe.', mistakes: ['Prendre 0,021 (Levene) comme p-value.'] },
      },
      {
        id: 'p3-7', concept: 'c3-two', prompt: 'Satisfaction de 4 clients avant / après une formation des vendeurs : avant 5, 6, 4, 7 ; après 7, 6, 8, 9. Calcule le t apparié (3 décimales).', hint: 'd = 2, 0, 4, 2 ; d̄ = 2 ; s_d = √(8/3).', answer: { type: 'number', value: 2.449, tol: 0.005 },
        correction: {
          asked: 'Statistique du test t apparié.', recognize: 'Mêmes clients avant / après ⇒ appariés.', formula: r`$t=\frac{\bar d}{s_d/\sqrt n}$`, substitution: r`$\frac{2}{1{,}633/\sqrt4}$`,
          steps: ['d = 2, 0, 4, 2 ; d̄ = 8/4 = 2', 'Écarts : 0, −2, 2, 0 ; somme des carrés = 8', 's_d² = 8/3 = 2,667 ; s_d = 1,633', 't = 2/(1,633/2) = 2,449'], result: 't ≈ 2,449 ; ddl = 3 ; critique 3,182 ⇒ non-rejet', exam: r`$\bar d=2$, $s_d=1{,}633$, $t=\frac{2}{1{,}633/2}\approx2{,}449<t_{3;0,975}=3{,}182$ : on ne rejette pas $H_0$ (pas d’effet significatif au seuil de 5 %).`, mistakes: ['Faire un t indépendant.'],
          calc: { mode: 'STAT (SD) sur les différences', steps: [{ keys: ['MODE', '1', '0'] }, { keys: ['2', 'DATA', '0', 'DATA', '4', 'DATA', '2', 'DATA'] }, { keys: ['stat:xbar', '='], note: 'd̄ = 2' }, { keys: ['stat:sx', '='], note: 's_d = 1,632993' }], expected: 'd̄ = 2 ; s_d ≈ 1,633', interpretation: 'Saisis les différences, pas les valeurs avant / après.' },
        },
      },
      {
        id: 'p3-8', concept: 'c3-choose', prompt: 'On veut comparer le chiffre d’affaires moyen de 3 types de magasins (A, B, C). Quel test ?', hint: 'Plus de 2 groupes.',
        answer: { type: 'choice', options: ['t de Student indépendant', 't apparié', 'ANOVA à un facteur', 'χ² d’indépendance'], correct: 2 },
        correction: { asked: 'Choix du test.', recognize: 'Quanti (CA) × quali à 3 modalités.', formula: '—', substitution: '—', steps: ['3 groupes indépendants ⇒ ANOVA à un facteur'], result: 'ANOVA', exam: 'Le chiffre d’affaires est quantitatif et le type de magasin est qualitatif à 3 modalités : on utilise l’ANOVA à un facteur (H0 : μA = μB = μC).', mistakes: ['Faire 3 tests t.'] },
      },
    ],
  },
}
