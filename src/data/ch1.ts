import type { Chapter } from './types'
import { guideRecall, guideStatEntry } from './calc'

const r = String.raw

export const ch1: Chapter = {
  id: 'ch1',
  number: 1,
  title: 'Fondements de l’inférence & échantillonnage',
  short: 'Échantillonnage',
  description:
    'Population vs échantillon, paramètre vs statistique, distribution d’échantillonnage de la moyenne (avec et sans remise) et lois usuelles.',
  sourceFiles: ['chapitre 1 ,statistiques inférentielles.pdf', 'Fondements_de_l_Inférence_Statistique.pdf', 'exercices bi.pdf (Ex. chapitre 1)'],
  concepts: [
    {
      id: 'c1-variables',
      title: 'Les types de variables',
      priority: 'B',
      simple: r`Une **variable** est ce qu’on observe sur chaque individu. Elle est soit **qualitative** (une catégorie : genre, canal d’achat), soit **quantitative** (un nombre : montant, temps).

- Qualitative **nominale** : pas d’ordre (genre, profession).
- Qualitative **ordinale** : un ordre existe (satisfaction faible / moyenne / élevée, échelle de Likert).
- Quantitative **discrète** : on compte (nombre de commandes : 5, 6, 7).
- Quantitative **continue** : on mesure (chiffre d’affaires, temps de livraison).`,
      why: r`C’est le **type des variables** qui décide du test à utiliser au chapitre 3 : qualitative × qualitative ⇒ χ² ; qualitative (2 groupes) × quantitative ⇒ t de Student ; quantitative × quantitative ⇒ corrélation. Le DS commençait justement par « identifier la variable quantitative et la variable qualitative ».`,
      how: r`Pose-toi une question : « est-ce que je peux faire une **moyenne** de cette variable ? » Oui ⇒ quantitative. Non ⇒ qualitative.`,
      realExample: r`Dans le DS : **Stress_Moy** (score de 1 à 5) est quantitative ; **Genre** (masculin / féminin) est qualitative et sert de **variable de regroupement**.`,
      mathExample: r`Variable dépendante $Y$ = ce qu’on veut expliquer (chiffre d’affaires). Variables indépendantes $X$ = ce qui peut l’expliquer (budget pub, canal…).`,
      derja: 'Ken tnajjem t7seb moyenne mte3ha → quantitative. Ken hiya catégorie (rajel/mra, site/app) → qualitative.',
      terms: [['modalité', 'valeur possible d’une variable qualitative (ex. Licence, Master, Doctorat)'], ['variable de regroupement', 'variable qualitative qui forme les groupes à comparer']],
      misconceptions: ['Une variable codée 1 / 2 (Genre = 1 ou 2 dans SPSS) n’est PAS quantitative : le code ne sert qu’à nommer le groupe.', 'Une note de satisfaction sur 1 à 5 moyennée sur 8 questions (Stress_Moy) se traite comme quantitative.'],
      visual: 'decision-tree',
    },
    {
      id: 'c1-param',
      title: 'Population, échantillon, paramètre, statistique',
      priority: 'A',
      simple: r`La **population** = tout le monde qu’on veut étudier (taille $N$). L’**échantillon** = la partie qu’on observe vraiment (taille $n$).

Un **paramètre** décrit la population ($\mu$, $\sigma$, $P$) : il est en général **inconnu**. Une **statistique** est calculée sur l’échantillon ($\bar{x}$, $s$, $p$) : elle est **connue** et sert à estimer le paramètre.`,
      why: r`On ne peut pas interroger 20 000 clients : c’est trop cher et trop long. On en interroge 500, puis on **généralise**. C’est ça, la statistique **inférentielle** : estimation (chap. 2) + tests (chap. 3).`,
      how: r`Règle des lettres : **lettres grecques = population** ($\mu, \sigma, P$), **lettres latines = échantillon** ($\bar{x}, s, p$). La différence entre les deux s’appelle l’**erreur d’échantillonnage** : $\bar{x}-\mu$, $s-\sigma$, $p-P$.`,
      realExample: r`Le vrai panier moyen de tous les clients ($\mu$) est inconnu. Sur 36 clients on observe $\bar{x}=120$ DT : c’est une statistique qui estime $\mu$.`,
      mathExample: r`Proportion d’échantillon : $p=\dfrac{x}{n}$. Sur 50 clients, 12 achètent ⇒ $p = 12/50 = 0{,}24$ (24 %).`,
      derja: 'El population = el kol. El échantillon = chwaya menhom. El paramètre ma na3rfouhech, nestimiwh bel statistique.',
      terms: [['paramètre', 'mesure calculée sur toute la population'], ['statistique', 'mesure calculée sur l’échantillon'], ['erreur d’échantillonnage', 'écart entre statistique et paramètre']],
      misconceptions: ['« Une statistique est égale au paramètre » : non, elle varie d’un échantillon à l’autre.', 'Population « infinie » ne veut pas dire immense : cela veut dire qu’on peut négliger N (ou tirage avec remise).'],
      visual: 'sampling',
    },
    {
      id: 'c1-variance',
      title: 'Variance de la population vs variance corrigée',
      priority: 'A',
      simple: r`Deux formules, deux situations :

$$\sigma^2=\frac{\sum (x_i-\mu)^2}{N}\qquad\text{vs}\qquad s^2=\frac{\sum (x_i-\bar{x})^2}{n-1}$$

On divise par $N$ quand on a **toute la population**, par $n-1$ quand on a un **échantillon** et qu’on veut estimer la variance de la population.`,
      why: r`Dans un échantillon, les valeurs sont plus proches de **leur** moyenne $\bar{x}$ que de la vraie moyenne $\mu$ : on sous-estimerait la dispersion. Diviser par $n-1$ (plus petit) **corrige ce biais**.`,
      how: r`Ch1 Ex1 : « population mère de 5 clients » ⇒ diviseur $N=5$. Ch2 : « échantillon de 10 commandes » ⇒ diviseur $n-1=9$.`,
      realExample: r`Deux fournisseurs ont tous deux un délai moyen de 10 jours, mais A (9, 10, 11, 9, 11) est régulier et B (2, 18, 5, 15, 10) ne l’est pas : la **variance mesure le risque**.`,
      mathExample: r`Population 20, 22, 24, 26, 28 : $\mu=24$, $\sum(x_i-\mu)^2=16+4+0+4+16=40$, donc $\sigma^2=40/5=8$ et $\sigma=\sqrt8\approx2{,}828$ DT.`,
      misconceptions: ['Confondre σx (diviseur n) et sx (diviseur n − 1) sur la calculatrice.', 'Donner la variance (DT²) quand on demande l’écart-type (DT).'],
      calc: guideStatEntry('20, 22, 24, 26, 28', 'Puis lis σx (population) — et non sx.'),
    },
    {
      id: 'c1-sampling-dist',
      title: 'La distribution d’échantillonnage de la moyenne',
      priority: 'A',
      simple: r`Si on tire **tous** les échantillons possibles de taille $n$ et qu’on calcule la moyenne $\bar{X}$ de chacun, on obtient une **liste de moyennes**. Cette liste a sa propre moyenne et son propre écart-type : c’est la **distribution d’échantillonnage**.

$$E(\bar{X})=\mu \qquad \sigma_{\bar X}=\frac{\sigma}{\sqrt n}\ \text{(avec remise / population infinie)}$$`,
      why: r`Elle explique **pourquoi un échantillon suffit** : la moyenne des moyennes tombe pile sur $\mu$, et les moyennes se dispersent **moins** que les individus (on divise par $\sqrt n$). Plus $n$ est grand, plus $\bar x$ est précis. C’est la base des intervalles de confiance.`,
      how: r`1. Lister les échantillons. 2. Calculer chaque $\bar x$. 3. Calculer la moyenne et l’écart-type de ces $\bar x$ (avec le diviseur = **nombre d’échantillons**). 4. Comparer aux formules théoriques.`,
      realExample: r`Un analyste qui refait 100 fois la même enquête sur 36 clients obtient 100 paniers moyens différents mais centrés sur le vrai panier moyen.`,
      mathExample: r`Population {1, 2, 3} ($\mu=2$, $\sigma^2=2/3$), $n=2$ avec remise : 9 échantillons, moyennes 1 ; 1,5 ; 2 ; 1,5 ; 2 ; 2,5 ; 2 ; 2,5 ; 3. Moyenne = 18/9 = 2 = $\mu$ ✔. $\sigma_{\bar X}^2 = 39/9-4=1/3$ et $\sigma/\sqrt n=\sqrt{2/3}/\sqrt2=\sqrt{1/3}$ ✔.`,
      derja: 'Kol échantillon y3tik moyenne. El moyenne mta3 el moyennes = μ. W el moyennes moch m-tfar9in barcha : σ/√n.',
      terms: [['distribution d’échantillonnage', 'loi des valeurs d’une statistique sur tous les échantillons possibles de même taille'], ['erreur standard (erreur-type)', 'écart-type de la distribution d’échantillonnage : σ/√n']],
      misconceptions: ['Diviser par n − 1 pour l’écart-type de la distribution d’échantillonnage : on divise par le NOMBRE d’échantillons (10 ou 25 dans l’exercice du prof).', 'Confondre σ (dispersion des individus) et σ/√n (dispersion des moyennes).'],
      visual: 'sampling',
    },
    {
      id: 'c1-exhaustif',
      title: 'Tirage avec remise vs sans remise (exhaustif)',
      priority: 'A',
      simple: r`**Avec remise** (non exhaustif) : un individu peut être tiré 2 fois ; l’ordre compte ⇒ $N^n$ échantillons.

**Sans remise** (exhaustif) : chaque individu au plus une fois ; l’ordre ne compte pas ⇒ $C_N^n$ échantillons, et on multiplie l’écart-type par le **facteur de correction** :
$$\sigma_{\bar X}=\frac{\sigma}{\sqrt n}\sqrt{\frac{N-n}{N-1}}$$`,
      why: r`Sans remise dans une **petite** population, l’échantillon « couvre » une bonne partie de la population : les moyennes varient moins. Le facteur $\sqrt{(N-n)/(N-1)}<1$ réduit l’erreur.`,
      how: r`Lis le mot-clé : « exhaustif / sans remise » ⇒ $C_N^n$ + facteur. « Non exhaustif / avec remise » ou population infinie ⇒ $N^n$ + $\sigma/\sqrt n$. Si $n/N$ est très petit (< 5 %), le facteur ≈ 1.`,
      realExample: r`On tire 36 clients parmi exactement 500 sans remise (Ch2 Ex2) : facteur $\sqrt{464/499}\approx0{,}9644$ ⇒ intervalle un peu plus étroit.`,
      mathExample: r`$N=5$, $n=3$ sans remise : $C_5^3=\dfrac{5!}{3!\,2!}=10$ échantillons. $N=5$, $n=2$ avec remise : $5^2=25$ échantillons.`,
      misconceptions: ['Avec remise, (20 ; 22) et (22 ; 20) sont deux échantillons DIFFÉRENTS.', 'Oublier la racine carrée dans le facteur de correction.'],
      calc: {
        title: 'Calculer C(5,3) et 5²',
        mode: 'NORMAL : MODE puis 0',
        steps: [
          { keys: ['5', '2ndF', 'nCr', '3', '='], note: 'nCr est la fonction secondaire (orange) : appuie sur 2ndF puis la touche qui porte nCr.' },
          { keys: ['5', 'x²', '='], note: 'Pour Nⁿ en général : N, touche y^x, n, =.' },
        ],
        expected: '10 puis 25',
        interpretation: '10 échantillons sans remise (n = 3) ; 25 échantillons avec remise (n = 2).',
      },
    },
    {
      id: 'c1-laws',
      title: 'Les lois usuelles : Normale, Z, χ², Student',
      priority: 'B',
      simple: r`- **Normale** $N(\mu,\sigma^2)$ : la cloche. Centre $\mu$, largeur $\sigma$.
- **Centrée réduite** $Z=\dfrac{X-\mu}{\sigma}\sim N(0,1)$ : la cloche « standard » des tables (1,96 pour 95 %).
- **Khi-deux** $\chi^2(k)$ : somme de $k$ carrés de $N(0,1)$ ; toujours positive, asymétrique ; $E=k$, $V=2k$. Sert pour l’**indépendance** de 2 variables qualitatives et pour la **variance**.
- **Student** $t(k)$ : comme la normale mais avec des **queues plus épaisses** quand $k$ est petit ; $E=0$, $V=k/(k-2)$. Sert pour une **moyenne quand σ est inconnu**.`,
      why: r`Chaque test compare une valeur calculée à une **valeur critique** lue dans la bonne table. Choisir la bonne loi = choisir la bonne table.`,
      how: r`Degrés de liberté : une moyenne ⇒ $n-1$ ; deux moyennes indépendantes ⇒ $n_1+n_2-2$ ; appariés ⇒ $n-1$ (paires) ; tableau $r\times c$ ⇒ $(r-1)(c-1)$.`,
      realExample: r`« Le canal d’achat influence-t-il la décision d’achat ? » ⇒ deux variables qualitatives ⇒ χ².`,
      mathExample: r`$\chi^2(4)$ : espérance 4, variance 8, valeurs $>0$. Avec 10 observations : Student à **9** ddl (pas 10) ⇒ $t_{0,975;9}=2{,}262$.`,
      misconceptions: ['Student t(n) au lieu de t(n − 1).', 'Croire que le χ² peut être négatif : c’est une somme de carrés.'],
      visual: 'student',
    },
  ],
  summary: [
    {
      title: '1. Le vocabulaire de base',
      priority: 'A',
      items: [
        { kind: 'def', title: 'Statistique inférentielle', text: r`Tirer des conclusions sur une **population** à partir d’un **échantillon** : estimation + tests d’hypothèses.` },
        {
          kind: 'compare',
          title: 'Population (paramètre) vs échantillon (statistique)',
          text: 'Lettres grecques = population ; lettres latines = échantillon.',
          table: {
            head: ['', 'Population', 'Échantillon'],
            rows: [
              ['Taille', '$N$', '$n$'],
              ['Moyenne', r`$\mu$`, r`$\bar x$`],
              ['Écart-type', r`$\sigma$`, '$s$'],
              ['Proportion', '$P$', '$p=x/n$'],
              ['Variance', r`$\sigma^2=\frac{\sum(x_i-\mu)^2}{N}$`, r`$s^2=\frac{\sum(x_i-\bar x)^2}{n-1}$`],
            ],
          },
        },
        { kind: 'def', title: 'Erreur d’échantillonnage', text: r`Différence entre la statistique et le paramètre : $\bar x-\mu$, $s-\sigma$, $p-P$.` },
        { kind: 'memo', title: 'Types de variables', text: r`Qualitative **nominale** / **ordinale** ; quantitative **discrète** (compter) / **continue** (mesurer).` },
      ],
    },
    {
      title: '2. Distribution d’échantillonnage de la moyenne',
      priority: 'A',
      items: [
        { kind: 'def', title: 'Définition', text: r`Distribution des valeurs prises par $\bar X$ sur **tous** les échantillons possibles de même taille $n$.` },
        { kind: 'key', title: 'Résultat n°1 (toujours)', text: r`$E(\bar X)=\mu$ : la moyenne des moyennes = moyenne de la population.` },
        {
          kind: 'compare',
          title: 'Avec ou sans remise ?',
          text: '',
          table: {
            head: ['', 'Avec remise (non exhaustif)', 'Sans remise (exhaustif)'],
            rows: [
              ['Nb d’échantillons', '$N^n$ (ordre compte)', '$C_N^n$ (ordre ne compte pas)'],
              [r`$\sigma_{\bar X}$`, r`$\dfrac{\sigma}{\sqrt n}$`, r`$\dfrac{\sigma}{\sqrt n}\sqrt{\dfrac{N-n}{N-1}}$`],
              ['Ex. prof (N = 5)', 'n = 2 ⇒ 25 éch., σ = 2', 'n = 3 ⇒ 10 éch., σ ≈ 1,1547'],
            ],
          },
        },
        { kind: 'warn', title: 'Piège', text: r`L’écart-type « calculé à la main » de la liste des moyennes se divise par le **nombre d’échantillons**, pas par $n-1$.` },
        { kind: 'key', title: 'Conclusion à savoir rédiger', text: r`L’écart-type de $\bar X$ **diminue quand $n$ augmente** ; le tirage sans remise réduit encore la dispersion grâce au facteur de correction.` },
      ],
    },
    {
      title: '3. Les lois usuelles',
      priority: 'B',
      items: [
        {
          kind: 'compare',
          title: 'Quelle loi pour quoi ?',
          text: '',
          table: {
            head: ['Loi', 'Notation', 'Paramètre', 'Utilisation'],
            rows: [
              ['Normale', r`$N(\mu,\sigma^2)$`, r`$\mu,\sigma$`, 'modéliser une variable continue'],
              ['Centrée réduite', '$N(0,1)$', 'aucun', 'tables, IC / tests avec σ connu ou n ≥ 30'],
              ['Khi-deux', r`$\chi^2(k)$`, 'ddl k', 'indépendance, ajustement, variance'],
              ['Student', '$t(k)$', 'ddl k', 'moyenne avec σ inconnu (petit n)'],
            ],
          },
        },
        { kind: 'memo', title: 'Moments à connaître', text: r`$\chi^2(k)$ : $E=k$, $V=2k$. $t(k)$ : $E=0$, $V=\frac{k}{k-2}$ ($k>2$). $N(\mu,\sigma^2)$ : $E=\mu$, $V=\sigma^2$.` },
        { kind: 'def', title: 'Erreur standard', text: r`Mesure la proximité entre la moyenne de l’échantillon et la vraie moyenne : $\sigma/\sqrt n$. Plus elle est grande, plus $\bar x$ risque d’être loin de $\mu$.` },
      ],
    },
    {
      title: '4. Méthodes d’échantillonnage',
      priority: 'C',
      items: [
        {
          kind: 'compare',
          title: 'À savoir définir en une ligne',
          text: '',
          table: {
            head: ['Méthode', 'Principe'],
            rows: [
              ['Aléatoire simple', 'chaque individu a la même probabilité connue (tirer 500 clients parmi 20 000)'],
              ['Systématique', 'un départ puis un individu tous les k éléments'],
              ['Stratifié', 'découpage en strates (région, sexe…) puis tirage dans chaque strate'],
              ['Par grappes', 'groupes naturels (agences, classes) dont on tire certains en entier'],
            ],
          },
        },
      ],
    },
  ],
  formulas: [
    {
      id: 'f1-mu',
      name: 'Moyenne de la population',
      priority: 'A',
      latex: r`\mu=\frac{\sum x_i}{N}`,
      symbols: [[r`x_i`, 'valeurs de la population'], ['N', 'taille de la population']],
      when: 'On te donne TOUTES les valeurs de la population mère.',
      conditions: 'Population finie entièrement connue.',
      clues: '« population mère composée de 5 clients », « déterminer la moyenne de la population ».',
      example: r`$(20+22+24+26+28)/5=24$ DT.`,
      mistakes: ['Utiliser la notation x̄ au lieu de μ.'],
    },
    {
      id: 'f1-sigma',
      name: 'Variance / écart-type de la population',
      priority: 'A',
      latex: r`\sigma^2=\frac{\sum (x_i-\mu)^2}{N}=\frac{\sum x_i^2}{N}-\mu^2\qquad \sigma=\sqrt{\sigma^2}`,
      symbols: [[r`\sigma^2`, 'variance de la population'], ['N', 'taille de la population']],
      when: 'Dispersion d’une population entièrement connue.',
      conditions: 'Diviseur N (pas N − 1).',
      clues: '« variance de la population mère ».',
      example: r`$\sigma^2=40/5=8$, $\sigma=\sqrt8\approx2{,}828$.`,
      mistakes: ['Diviser par N − 1.', 'Sur la calculatrice : lire sx au lieu de σx.'],
      confuseWith: 'f2-s2',
    },
    {
      id: 'f1-ex',
      name: 'Espérance de la moyenne d’échantillon',
      priority: 'A',
      latex: r`E(\bar X)=\mu`,
      symbols: [[r`\bar X`, 'moyenne d’un échantillon (variable aléatoire)']],
      when: 'Toujours (avec ou sans remise).',
      conditions: 'Aucune.',
      clues: '« vérifier que E(X̄) = μ », « moyenne de la distribution d’échantillonnage ».',
      example: r`Moyenne des 10 moyennes = 240/10 = 24 = μ.`,
      mistakes: ['Calculer une moyenne pondérée par n au lieu du nombre d’échantillons.'],
    },
    {
      id: 'f1-se',
      name: 'Écart-type de X̄ — avec remise / population infinie',
      priority: 'A',
      latex: r`\sigma_{\bar X}=\frac{\sigma}{\sqrt n}`,
      symbols: [[r`\sigma`, 'écart-type de la population'], ['n', 'taille de l’échantillon']],
      when: 'Tirage non exhaustif (avec remise) ou population infinie.',
      conditions: 'Échantillons indépendants.',
      clues: '« avec remise », « non exhaustif », « population considérée comme infinie ».',
      example: r`$2{,}828/\sqrt2=2$ DT.`,
      mistakes: ['Oublier la racine sur n.'],
      confuseWith: 'f1-se-fpc',
    },
    {
      id: 'f1-se-fpc',
      name: 'Écart-type de X̄ — sans remise (exhaustif)',
      priority: 'A',
      latex: r`\sigma_{\bar X}=\frac{\sigma}{\sqrt n}\sqrt{\frac{N-n}{N-1}}`,
      symbols: [['N', 'taille de la population'], ['n', 'taille de l’échantillon'], [r`\sqrt{\frac{N-n}{N-1}}`, 'facteur de correction (coefficient d’exhaustivité)']],
      when: 'Tirage sans remise dans une population finie de taille connue.',
      conditions: 'N connu. Négligeable si n/N < 5 %.',
      clues: '« exhaustif », « sans remise », « la plateforme compte exactement 500 clients ».',
      example: r`$\frac{2{,}828}{\sqrt3}\sqrt{\frac{2}{4}}\approx1{,}1547$ DT.`,
      mistakes: ['Inverser N − n et N − 1.', 'Oublier la racine du facteur.'],
      confuseWith: 'f1-se',
    },
    {
      id: 'f1-count',
      name: 'Nombre d’échantillons possibles',
      priority: 'A',
      latex: r`\text{sans remise : } C_N^n=\frac{N!}{n!\,(N-n)!}\qquad \text{avec remise : } N^n`,
      symbols: [['N', 'taille de la population'], ['n', 'taille de l’échantillon']],
      when: '« Former tous les échantillons ».',
      conditions: 'Sans remise : ordre ignoré. Avec remise : ordre compté.',
      clues: '« former tous les échantillons de taille n ».',
      example: r`$C_5^3=10$ ; $5^2=25$.`,
      mistakes: ['Avec remise, oublier les échantillons « miroirs » (22 ; 20).'],
    },
    {
      id: 'f1-p',
      name: 'Proportion d’échantillon',
      priority: 'B',
      latex: r`p=\frac{x}{n}`,
      symbols: [['x', 'nombre d’individus ayant le caractère'], ['n', 'taille de l’échantillon']],
      when: 'Variable qualitative (taux de conversion, satisfaction…).',
      conditions: '—',
      clues: '« sur 400 clients, 300 sont satisfaits ».',
      example: r`$300/400=0{,}75$.`,
      mistakes: ['Garder un pourcentage (75) dans les formules au lieu de 0,75.'],
    },
    {
      id: 'f1-z',
      name: 'Centrer-réduire',
      priority: 'B',
      latex: r`Z=\frac{X-\mu}{\sigma}\sim N(0,1)`,
      symbols: [['X', 'variable normale'], [r`\mu,\sigma`, 'moyenne et écart-type']],
      when: 'Passer d’une loi normale quelconque à la table N(0,1).',
      conditions: 'X normale.',
      clues: '« loi normale centrée réduite ».',
      example: r`$X\sim N(50;10^2)$, $x=69{,}6$ ⇒ $z=1{,}96$.`,
      mistakes: ['Diviser par la variance au lieu de l’écart-type.'],
    },
  ],
  practice: {
    title: 'Les ventes de 4 vendeurs',
    context: r`*(Exercice d’entraînement généré par StatLab — pas un exercice du professeur.)*

Une petite agence compte $N=4$ vendeurs. Leurs ventes de la semaine (en unités) sont : **2 ; 4 ; 6 ; 8**. On considère cette agence comme la **population mère**.`,
    questions: [
      {
        id: 'p1-1', concept: 'c1-param', prompt: r`Calcule la moyenne $\mu$ de la population.`, hint: 'Somme des 4 valeurs divisée par N = 4.',
        answer: { type: 'number', value: 5, tol: 0.001, unit: 'unités' },
        correction: {
          asked: 'La moyenne d’une population entièrement connue.', recognize: '« population mère » ⇒ notation μ, diviseur N.',
          formula: r`$\mu=\dfrac{\sum x_i}{N}$`, substitution: r`$\mu=\dfrac{2+4+6+8}{4}$`, steps: ['2 + 4 + 6 + 8 = 20', '20 / 4 = 5'],
          result: 'μ = 5 unités', exam: r`$\mu=\frac{\sum x_i}{N}=\frac{20}{4}=5$ unités.`, mistakes: ['Écrire x̄ au lieu de μ.'],
          calc: guideRecall(['xbar'], '5', 'La calculatrice note toujours la moyenne x̄, même pour une population.'),
        },
      },
      {
        id: 'p1-2', concept: 'c1-variance', prompt: r`Calcule l’écart-type $\sigma$ de la population (3 décimales).`, hint: 'Écarts à la moyenne : −3, −1, 1, 3. Diviseur N = 4.',
        answer: { type: 'number', value: 2.236, tol: 0.002 },
        correction: {
          asked: 'L’écart-type de la population.', recognize: 'Population complète ⇒ diviseur N (σx sur la calculatrice).',
          formula: r`$\sigma^2=\dfrac{\sum(x_i-\mu)^2}{N}$`, substitution: r`$\sigma^2=\dfrac{9+1+1+9}{4}$`, steps: ['Σ(xᵢ − μ)² = 9 + 1 + 1 + 9 = 20', 'σ² = 20/4 = 5', 'σ = √5 ≈ 2,236'],
          result: 'σ ≈ 2,236 unités', exam: r`$\sigma^2=\frac{20}{4}=5$ ; $\sigma=\sqrt5\approx2{,}236$ unités.`, mistakes: ['Utiliser sx = 2,582 (diviseur n − 1).'],
          calc: { ...guideStatEntry('2, 4, 6, 8'), steps: [...guideStatEntry('2, 4, 6, 8').steps, { keys: ['stat:sigx', '='], note: 'σx (diviseur n)' }], expected: '2,236067977', interpretation: 'σx car on a toute la population.' },
        },
      },
      {
        id: 'p1-3', concept: 'c1-exhaustif', prompt: r`Combien d’échantillons de taille $n=2$ peut-on former **sans remise** ?`, hint: 'C(N, n) avec N = 4, n = 2.',
        answer: { type: 'number', value: 6, tol: 0 },
        correction: {
          asked: 'Le nombre d’échantillons exhaustifs.', recognize: '« sans remise » ⇒ combinaisons.',
          formula: r`$C_N^n=\dfrac{N!}{n!(N-n)!}$`, substitution: r`$C_4^2=\dfrac{4!}{2!\,2!}$`, steps: ['4! = 24 ; 2!·2! = 4', '24/4 = 6'],
          result: '6 échantillons : (2;4) (2;6) (2;8) (4;6) (4;8) (6;8)', exam: r`Tirage exhaustif : $C_4^2=\frac{4!}{2!2!}=6$ échantillons.`, mistakes: ['Compter (4;2) en plus de (2;4).'],
          calc: { mode: 'NORMAL', steps: [{ keys: ['4', '2ndF', 'nCr', '2', '='] }], expected: '6', interpretation: '6 échantillons non ordonnés.' },
        },
      },
      {
        id: 'p1-4', concept: 'c1-sampling-dist', prompt: r`Calcule la moyenne de la distribution d’échantillonnage des moyennes (sans remise, $n=2$).`, hint: 'Moyennes : 3, 4, 5, 5, 6, 7.',
        answer: { type: 'number', value: 5, tol: 0.001 },
        correction: {
          asked: 'E(X̄) à partir de la liste des moyennes.', recognize: '« moyenne de la distribution d’échantillonnage ».',
          formula: r`$E(\bar X)=\dfrac{\sum \bar x_k}{\text{nb d'échantillons}}$`, substitution: r`$\dfrac{3+4+5+5+6+7}{6}$`, steps: ['Somme = 30', '30/6 = 5'],
          result: 'E(X̄) = 5 = μ ✔', exam: r`$E(\bar X)=\frac{30}{6}=5=\mu$ : la moyenne des moyennes est égale à la moyenne de la population.`, mistakes: ['Diviser par n = 2 au lieu de 6.'],
          calc: guideStatEntry('3, 4, 5, 5, 6, 7', 'Puis lis x̄ : 5.'),
        },
      },
      {
        id: 'p1-5', concept: 'c1-exhaustif', prompt: r`Calcule $\sigma_{\bar X}$ (sans remise) avec la formule théorique (4 décimales).`, hint: r`$\sigma/\sqrt n \times \sqrt{(N-n)/(N-1)}$ avec σ = √5.`,
        answer: { type: 'number', value: 1.291, tol: 0.002 },
        correction: {
          asked: 'L’écart-type de X̄ en tirage exhaustif.', recognize: '« sans remise » + N petit ⇒ facteur de correction.',
          formula: r`$\sigma_{\bar X}=\dfrac{\sigma}{\sqrt n}\sqrt{\dfrac{N-n}{N-1}}$`, substitution: r`$\dfrac{\sqrt5}{\sqrt2}\sqrt{\dfrac{4-2}{4-1}}$`,
          steps: ['√5/√2 = 1,5811', '√(2/3) = 0,8165', '1,5811 × 0,8165 = 1,2910', 'Vérification directe : Σ(x̄ − 5)² = 4+1+0+0+1+4 = 10 ; 10/6 = 1,6667 ; √1,6667 = 1,2910 ✔'],
          result: 'σ_X̄ ≈ 1,2910', exam: r`$\sigma_{\bar X}=\frac{\sqrt5}{\sqrt2}\sqrt{\frac{2}{3}}\approx1{,}2910$ ; même valeur que le calcul direct, la formule est vérifiée.`, mistakes: ['Oublier le facteur ⇒ 1,5811.'],
          calc: { mode: 'NORMAL', steps: [{ keys: ['√', '5', '÷', '√', '2', '×', '√', '(', '2', 'a/b', '3', ')', '='], note: 'Avec la touche a/b, saisis 2/3 comme une fraction ; ferme bien chaque racine (flèche → pour sortir du champ).' }], expected: '1,290994449', interpretation: 'Écart-type des moyennes en tirage exhaustif.' },
        },
      },
      {
        id: 'p1-6', concept: 'c1-exhaustif', prompt: r`Avec remise et $n=2$, combien d’échantillons ordonnés ?`, hint: 'Nⁿ.',
        answer: { type: 'number', value: 16, tol: 0 },
        correction: {
          asked: 'Nombre d’échantillons non exhaustifs.', recognize: '« avec remise » ⇒ ordre compté ⇒ Nⁿ.',
          formula: '$N^n$', substitution: '$4^2$', steps: ['4² = 16'], result: '16 échantillons', exam: r`Tirage non exhaustif : $N^n=4^2=16$ échantillons.`, mistakes: ['Répondre 10 en oubliant les échantillons ordonnés miroirs.'],
        },
      },
      {
        id: 'p1-7', concept: 'c1-sampling-dist', prompt: r`Avec remise, $n=2$ : donne $\sigma_{\bar X}$ par la formule théorique (4 décimales).`, hint: 'σ/√n.',
        answer: { type: 'number', value: 1.5811, tol: 0.002 },
        correction: {
          asked: 'Écart-type de X̄ en tirage non exhaustif.', recognize: '« avec remise » ⇒ pas de facteur.',
          formula: r`$\sigma_{\bar X}=\dfrac{\sigma}{\sqrt n}$`, substitution: r`$\dfrac{\sqrt5}{\sqrt2}$`, steps: ['√(5/2) = √2,5 = 1,5811'],
          result: 'σ_X̄ ≈ 1,5811', exam: r`$\sigma_{\bar X}=\frac{\sigma}{\sqrt n}=\frac{\sqrt5}{\sqrt2}\approx1{,}5811$.`, mistakes: ['Appliquer le facteur de correction alors que le tirage est avec remise.'],
        },
      },
      {
        id: 'p1-8', concept: 'c1-param', prompt: 'Parmi ces grandeurs, laquelle est un PARAMÈTRE ?', hint: 'Paramètre = population = lettre grecque.',
        answer: { type: 'choice', options: ['La moyenne x̄ d’un échantillon de 2 vendeurs', 'La moyenne μ = 5 de l’agence', 'L’écart-type s d’un échantillon', 'La proportion p observée sur 50 clients'], correct: 1 },
        correction: {
          asked: 'Distinguer paramètre et statistique.', recognize: 'Paramètre ⇒ calculé sur toute la population.', formula: '—', substitution: '—', steps: ['μ est calculée sur les 4 vendeurs = toute la population.'],
          result: 'μ = 5 est un paramètre.', exam: 'μ est un paramètre car elle est calculée sur l’ensemble de la population ; x̄, s et p sont des statistiques (calculées sur un échantillon).', mistakes: ['Croire que « connu » veut dire « statistique ».'],
        },
      },
      {
        id: 'p1-9', concept: 'c1-param', prompt: r`Sur un échantillon de 50 clients de l’agence, 12 achètent. Donne la proportion d’échantillon $p$.`, hint: 'x / n.',
        answer: { type: 'number', value: 0.24, tol: 0.001 },
        correction: {
          asked: 'Une proportion d’échantillon.', recognize: '« sur 50 clients, 12 … ».', formula: '$p=x/n$', substitution: '$p=12/50$', steps: ['12/50 = 0,24'],
          result: 'p = 0,24 (24 %)', exam: r`$p=\frac{x}{n}=\frac{12}{50}=0{,}24$, soit 24 %.`, mistakes: ['Écrire 24 au lieu de 0,24 dans une formule.'],
        },
      },
    ],
  },
}
