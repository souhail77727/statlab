import type { Chapter } from './types'
import { guideStatEntry } from './calc'

const r = String.raw

export const ch2: Chapter = {
  id: 'ch2',
  number: 2,
  title: 'Estimation ponctuelle & intervalles de confiance',
  short: 'Estimation',
  description:
    'Estimer μ, σ² et p à partir d’un échantillon, puis construire un intervalle de confiance : Z ou Student, population finie, proportion, variance.',
  sourceFiles: ['Chapitre 2.pdf', 'Maîtriser_les_Intervalles_de_Confiance.pdf', 'Statistical_Estimation_Engineering.pdf', 'exercices bi.pdf (Ex. chapitre 2)', 'exercice statistique.pdf'],
  concepts: [
    {
      id: 'c2-vocab',
      title: 'Paramètre, estimateur, estimation',
      priority: 'B',
      simple: r`- **Paramètre** $\theta$ : la vraie valeur inconnue (ex. $\mu$).
- **Estimateur** $\hat\theta$ : la **formule** appliquée à l’échantillon (ex. $\bar X=\frac1n\sum X_i$). C’est une variable aléatoire.
- **Estimation** : le **nombre** obtenu (ex. $\bar x=12{,}4$).`,
      why: r`On veut savoir si une formule « vise bien ». Un bon estimateur est **sans biais** ($E(\hat\theta)=\theta$), de **faible variance**, **convergent** (meilleur quand $n$ grandit) et **efficace** (variance minimale parmi les sans-biais).`,
      how: r`Biais $=E(\hat\theta)-\theta$. Erreur quadratique moyenne : $EQM=Var(\hat\theta)+Biais^2$. Ex. du cours : variance 4, biais 2 ⇒ $EQM=4+2^2=8$.`,
      realExample: r`$S^2$ avec $n-1$ est **sans biais** ; avec $n$ il est biaisé (il sous-estime), surtout pour un petit échantillon.`,
      mathExample: r`$EQM=Var+Biais^2$ ; si l’estimateur est sans biais, $EQM=Var(\hat\theta)$.`,
      misconceptions: ['Estimateur et estimation ne sont pas synonymes : formule vs nombre.'],
    },
    {
      id: 'c2-point',
      title: 'Estimation ponctuelle de μ, σ² et p',
      priority: 'A',
      simple: r`On estime chaque paramètre par « son équivalent » dans l’échantillon :
$$\hat\mu=\bar x=\frac{\sum x_i}{n}\qquad \hat\sigma^2=s^2=\frac{\sum(x_i-\bar x)^2}{n-1}\qquad \hat P=p=\frac{x}{n}$$

Quand l’énoncé donne directement $\sum x$ et $\sum x^2$, utilise la **formule développée** :
$$s^2=\frac{\sum x^2-\frac{(\sum x)^2}{n}}{n-1}$$`,
      why: r`C’est la **première question de presque chaque exercice** (Ch2 Ex1, Ex3, exercice statistique). Sans $\bar x$ et $s$, pas d’intervalle.`,
      how: r`Mot-clé « sans biais » ⇒ diviseur $n-1$. Mot-clé « estimation ponctuelle » ⇒ une seule valeur (pas d’intervalle).`,
      realExample: r`64 clients, $\sum x=3200$, $\sum x^2=163\,400$ ⇒ $\bar x=50$ DT, $s^2=\frac{163400-3200^2/64}{63}=\frac{3400}{63}\approx53{,}97$ DT².`,
      mathExample: r`Données 18 ; 20 ; 19 ; 21 ; 20 ; 22 ; 19 ; 18 ; 23 ; 20 : $\bar x=20$, $\sum(x-\bar x)^2=24$, $s^2=24/9\approx2{,}667$, $s\approx1{,}633$.`,
      derja: 'Estimation ponctuelle = ra9m wa7ed. Sans biais = n−1 dima.',
      misconceptions: ['Confondre Σx² (somme des carrés) et (Σx)² (carré de la somme).', 'Diviser par n alors qu’on demande « sans biais ».'],
      calc: guideStatEntry('les données de l’échantillon', 'Lis x̄ puis sx (diviseur n − 1). Pour s², calcule sx puis x².'),
    },
    {
      id: 'c2-ci-idea',
      title: 'L’idée d’un intervalle de confiance',
      priority: 'A',
      simple: r`Une estimation ponctuelle ($\bar x=52$) est presque toujours un peu fausse. On donne donc une **fourchette** :
$$IC=\text{estimation}\pm\underbrace{\text{valeur critique}\times\text{erreur standard}}_{\text{marge d'erreur }E}$$`,
      why: r`Le manager ne veut pas « 52 » mais « entre 50 et 54, avec 95 % de confiance ». Le niveau $1-\alpha$ (95 %) dit : si on répétait l’étude un grand nombre de fois, **environ 95 % des intervalles contiendraient** la vraie valeur.`,
      how: r`- Confiance ↑ (99 %) ⇒ valeur critique ↑ ⇒ intervalle **plus large**.
- $n$ ↑ ⇒ erreur standard ↓ ⇒ intervalle **plus étroit**.
- Bilatéral : $\alpha$ est partagé en $\alpha/2$ à gauche et $\alpha/2$ à droite.`,
      realExample: r`Panier moyen : $\bar x=52$, $\sigma=10$, $n=100$ ⇒ $E=1{,}96\times1=1{,}96$ ⇒ $IC_{95\%}=[50{,}04\,;\,53{,}96]$ D.`,
      mathExample: r`Valeurs Z : 90 % ⇒ 1,645 ; 95 % ⇒ 1,96 ; 99 % ⇒ 2,576.`,
      misconceptions: ['« μ a 95 % de chances d’être dans CET intervalle » : la formulation attendue est « avec un niveau de confiance de 95 %, on estime que μ se situe entre … et … ».'],
      visual: 'ci',
    },
    {
      id: 'c2-ci-mean',
      title: 'IC de la moyenne : Z ou Student ?',
      priority: 'A',
      simple: r`Trois cas, une seule question : **σ est-il connu ? n est-il grand ?**

| Situation | Loi | Formule |
|---|---|---|
| σ connu | Z | $\bar x\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}$ |
| σ inconnu, $n\ge30$ | Z (approx.) | $\bar x\pm z_{\alpha/2}\frac{s}{\sqrt n}$ |
| σ inconnu, $n<30$, pop. normale | Student $n-1$ ddl | $\bar x\pm t_{n-1;1-\alpha/2}\frac{s}{\sqrt n}$ |`,
      why: r`Quand on remplace $\sigma$ par $s$ avec peu de données, on ajoute de l’incertitude : la loi de Student (queues plus épaisses) donne une valeur critique **plus grande** que 1,96 ⇒ intervalle plus prudent.`,
      how: r`1. Repère $n$, $\bar x$, $s$ ou $\sigma$, niveau. 2. Choisis Z ou t. 3. Erreur standard $s/\sqrt n$. 4. Marge $E$. 5. Bornes $\bar x-E$ et $\bar x+E$. 6. Phrase d’interprétation.`,
      realExample: r`Ch2 Ex1 : $n=10$, $\sigma$ inconnu, population normale ⇒ Student 9 ddl, $t=2{,}262$ ⇒ $[18{,}83\,;\,21{,}17]$ min.`,
      mathExample: r`Petit échantillon du cours : $n=25$, $\bar x=50$, $S=10$ ⇒ $t_{0,975;24}=2{,}064$, $E=2{,}064\times10/5=4{,}128$ ⇒ $[45{,}87\,;\,54{,}13]$.`,
      derja: 'σ ma na3rfouhech w n sghir (<30) → Student b n−1. N kbir (≥30) → nraj3ou l 1,96.',
      misconceptions: ['Prendre t(n) au lieu de t(n − 1).', 'Utiliser Student pour n = 36 : le cours utilise l’approximation normale (1,96).'],
      visual: 'student',
    },
    {
      id: 'c2-fpc',
      title: 'Population finie : le coefficient d’exhaustivité',
      priority: 'A',
      simple: r`Si l’échantillon est tiré **sans remise** dans une population **finie** de taille $N$ connue, on multiplie l’erreur standard par
$$C=\sqrt{\frac{N-n}{N-1}}$$`,
      why: r`C’est le même facteur qu’au chapitre 1 : en tirant une part importante de la population, on réduit l’incertitude ⇒ intervalle plus étroit.`,
      how: r`Mots-clés : « exactement 500 clients », « prélevé sans remise ». Calcule $C$, puis $E=z\cdot\frac{s}{\sqrt n}\cdot C$.`,
      realExample: r`Ch2 Ex2 : $C=\sqrt{464/499}\approx0{,}9644$ ; erreur standard $3\times0{,}9644\approx2{,}893$ ; $E\approx5{,}67$ ⇒ $[114{,}33\,;\,125{,}67]$ DT.`,
      mathExample: r`Si $n/N<5\%$, $C\approx1$ et on peut l’ignorer.`,
      misconceptions: ['Appliquer C quand la population est « considérée comme infinie ».'],
    },
    {
      id: 'c2-prop',
      title: 'IC d’une proportion (et d’une différence de proportions)',
      priority: 'B',
      simple: r`$$p\pm z_{\alpha/2}\sqrt{\frac{p(1-p)}{n}}\qquad (p_1-p_2)\pm z\sqrt{\frac{p_1(1-p_1)}{n_1}+\frac{p_2(1-p_2)}{n_2}}$$`,
      why: r`Pour les KPI qualitatifs : taux de conversion, churn, satisfaction, A/B testing.`,
      how: r`Pour une différence : si l’IC **contient 0** ⇒ pas de différence significative ; s’il est **entièrement positif** ⇒ le groupe 1 est supérieur ; **entièrement négatif** ⇒ inférieur.`,
      realExample: r`300 satisfaits sur 400 : $p=0{,}75$, $E=1{,}96\sqrt{0{,}75\times0{,}25/400}=0{,}0424$ ⇒ $[70{,}76\%\,;\,79{,}24\%]$.`,
      mathExample: r`Campagnes A/B : $0{,}40-0{,}30=0{,}10$, erreur-type $0{,}030$ ⇒ $[0{,}0412\,;\,0{,}1588]$ : 0 exclu ⇒ A significativement meilleure.`,
      misconceptions: ['Utiliser 75 au lieu de 0,75.'],
    },
    {
      id: 'c2-var',
      title: 'IC de la variance (loi du χ²)',
      priority: 'B',
      simple: r`$$\frac{(n-1)S^2}{\chi^2_{sup}}\ <\ \sigma^2\ <\ \frac{(n-1)S^2}{\chi^2_{inf}}\qquad (n-1\text{ ddl})$$`,
      why: r`La loi du χ² n’est **pas symétrique** : on ne peut plus écrire « estimation ± marge ».`,
      how: r`**Piège des quantiles inversés** : le **grand** quantile (borne sup de la table) donne la **petite** borne de l’intervalle. Pour l’écart-type, on prend la racine des deux bornes.`,
      realExample: r`$n=16$, $S^2=25$ : numérateur $15\times25=375$ ; $375/27{,}488=13{,}64$ et $375/6{,}262=59{,}89$ ⇒ $\sigma^2\in[13{,}64\,;\,59{,}89]$, $\sigma\in[3{,}69\,;\,7{,}74]$.`,
      mathExample: r`SPSS ne donne pas cet IC : on le construit via Transformer > Calculer (IDF.CHISQ).`,
      misconceptions: ['Mettre le petit quantile sous la borne inférieure.'],
      visual: 'chi2',
    },
    {
      id: 'c2-n',
      title: 'Taille d’échantillon nécessaire',
      priority: 'B',
      simple: r`On fixe la marge d’erreur $E$ voulue et on isole $n$ :
$$n=\frac{z^2\sigma^2}{E^2}\ \text{(moyenne)}\qquad n=\frac{z^2\,p(1-p)}{E^2}\ \text{(proportion)}$$`,
      why: r`Planifier une enquête : combien de clients interroger pour une précision donnée ?`,
      how: r`Toujours **arrondir au-dessus** (96,04 ⇒ 97).`,
      realExample: r`$\sigma=5$ min, $E=1$ min, 95 % ⇒ $n=1{,}96^2\times25/1=96{,}04$ ⇒ 97 clients.`,
      mathExample: r`Si $p$ inconnu, on prend $p=0{,}5$ (cas le plus prudent).`,
      misconceptions: ['Arrondir 96,04 à 96 : la précision ne serait pas atteinte.'],
    },
    {
      id: 'c2-mle',
      title: 'Maximum de vraisemblance (recette)',
      priority: 'B',
      simple: r`Idée : choisir la valeur du paramètre qui rend **le plus probable** l’échantillon observé. Recette en 5 étapes : **densité → vraisemblance (produit) → log → dériver → égaler à 0**.`,
      why: r`Le cours contient un exercice type ($x_1=4$, $x_2=6$). Il faut savoir dérouler les étapes.`,
      how: r`$$L=\prod f(x_i)=\Big(\frac{1}{\sigma\sqrt{2\pi}}\Big)^n e^{-\frac{1}{2\sigma^2}\sum(x_i-\mu)^2}$$
$$\ell=-n\ln\sigma-\frac n2\ln(2\pi)-\frac{1}{2\sigma^2}\sum(x_i-\mu)^2$$
$\frac{\partial\ell}{\partial\mu}=0\Rightarrow\hat\mu=\bar x$ ; $\frac{\partial\ell}{\partial\sigma^2}=0\Rightarrow\hat\sigma^2=\frac1n\sum(x_i-\bar x)^2$.`,
      realExample: r`$x_1=4$, $x_2=6$ ⇒ $\hat\mu=5$, $\hat\sigma^2=\frac{(4-5)^2+(6-5)^2}{2}=1$.`,
      mathExample: r`Note : l’EMV de $\sigma^2$ divise par $n$ (biaisé) ; en pratique on corrige avec $n-1$.`,
      misconceptions: ['Oublier que ln transforme le produit en somme.'],
    },
  ],
  summary: [
    {
      title: '1. Vocabulaire de l’estimation',
      priority: 'B',
      items: [
        { kind: 'def', title: 'Estimateur', text: r`Fonction des observations $\hat\theta=g(X_1,\dots,X_n)$ ; variable aléatoire. L’**estimation** est sa valeur calculée.` },
        { kind: 'def', title: 'Sans biais', text: r`$E(\hat\theta)=\theta$. Biais $=E(\hat\theta)-\theta$.` },
        { kind: 'memo', title: 'EQM', text: r`$EQM(\hat\theta)=Var(\hat\theta)+Biais(\hat\theta)^2$.` },
        { kind: 'memo', title: '4 qualités', text: 'Sans biais · faible variance · convergent · efficace.' },
      ],
    },
    {
      title: '2. Estimation ponctuelle',
      priority: 'A',
      items: [
        {
          kind: 'compare', title: 'Paramètre → estimateur', text: '',
          table: { head: ['Paramètre', 'Estimateur', 'Exemple BI'], rows: [[r`$\mu$`, r`$\bar x=\frac{\sum x_i}{n}$`, 'panier moyen'], [r`$\sigma^2$`, r`$s^2=\frac{\sum(x_i-\bar x)^2}{n-1}$`, 'variabilité des ventes'], ['$P$', '$p=x/n$', 'taux de conversion']] },
        },
        { kind: 'key', title: 'Formule « Σx et Σx² »', text: r`$s^2=\dfrac{\sum x^2-(\sum x)^2/n}{n-1}$` },
        { kind: 'warn', title: 'Piège', text: r`$\sum x^2\neq(\sum x)^2$. Ex. : $163\,400$ vs $3200^2=10\,240\,000$.` },
      ],
    },
    {
      title: '3. Intervalles de confiance',
      priority: 'A',
      items: [
        { kind: 'key', title: 'Structure universelle', text: r`$IC=\text{estimation}\pm\text{valeur critique}\times\text{erreur standard}$` },
        {
          kind: 'compare', title: 'Arbre de choix (moyenne)', text: '',
          table: { head: ['Cas', 'Loi', 'Formule'], rows: [['σ connu', 'Z', r`$\bar x\pm z\frac{\sigma}{\sqrt n}$`], ['σ inconnu, n ≥ 30', 'Z', r`$\bar x\pm z\frac{s}{\sqrt n}$`], ['σ inconnu, n < 30', 't (n − 1)', r`$\bar x\pm t\frac{s}{\sqrt n}$`], ['Population finie sans remise', '× C', r`$\times\sqrt{\frac{N-n}{N-1}}$`]] },
        },
        { kind: 'memo', title: 'Valeurs critiques', text: r`Z : 1,645 (90 %) · 1,96 (95 %) · 2,576 (99 %). Student 95 % : $t_9=2{,}262$, $t_{24}=2{,}064$.` },
        { kind: 'key', title: 'Proportion', text: r`$p\pm z\sqrt{\frac{p(1-p)}{n}}$` },
        { kind: 'key', title: 'Variance', text: r`$\left[\frac{(n-1)S^2}{\chi^2_{sup}};\frac{(n-1)S^2}{\chi^2_{inf}}\right]$ — quantiles inversés.` },
        { kind: 'memo', title: 'Interprétation type', text: '« Avec un niveau de confiance de 95 %, on estime que [paramètre] de la population se situe entre … et … [unité]. »' },
        { kind: 'warn', title: 'Dynamique', text: 'Confiance ↑ ⇒ IC plus large. n ↑ ⇒ IC plus étroit.' },
      ],
    },
    {
      title: '4. Taille d’échantillon & MLE',
      priority: 'B',
      items: [
        { kind: 'key', title: 'Taille n', text: r`$n=\frac{z^2\sigma^2}{E^2}$ ou $n=\frac{z^2p(1-p)}{E^2}$ — arrondir au-dessus.` },
        { kind: 'memo', title: 'MLE en 5 étapes', text: 'Densité → vraisemblance L (produit) → ln L → dérivée → = 0. Résultats : μ̂ = x̄ ; σ̂² = (1/n)Σ(xᵢ − x̄)².' },
      ],
    },
  ],
  formulas: [
    {
      id: 'f2-xbar', name: 'Moyenne d’échantillon', priority: 'A', latex: r`\bar x=\frac{\sum x_i}{n}`,
      symbols: [[r`\sum x_i`, 'somme des observations'], ['n', 'taille de l’échantillon']], when: 'Toujours en premier.', conditions: '—',
      clues: '« calculer la moyenne de l’échantillon », « estimation ponctuelle de la moyenne ».', example: r`$200/10=20$ min.`, mistakes: ['Oublier une valeur : vérifie n sur la calculatrice.'],
    },
    {
      id: 'f2-s2', name: 'Variance corrigée (sans biais)', priority: 'A', latex: r`s^2=\frac{\sum(x_i-\bar x)^2}{n-1}=\frac{\sum x_i^2-\frac{(\sum x_i)^2}{n}}{n-1}`,
      symbols: [[r`s^2`, 'variance empirique corrigée'], ['n − 1', 'degrés de liberté']], when: 'Estimer σ² à partir d’un échantillon.', conditions: 'Échantillon (pas la population entière).',
      clues: '« écart-type empirique », « corrigé », « sans biais », données Σx et Σx².', example: r`$\frac{24}{9}=2{,}667$ ⇒ $s=1{,}633$.`, mistakes: ['Diviseur n.', 'Confondre Σx² et (Σx)².'], confuseWith: 'f1-sigma',
    },
    {
      id: 'f2-ci-z', name: 'IC de μ — σ connu (ou n ≥ 30)', priority: 'A', latex: r`\bar x\pm z_{\alpha/2}\,\frac{\sigma}{\sqrt n}`,
      symbols: [[r`z_{\alpha/2}`, 'valeur critique normale (1,96 à 95 %)'], [r`\sigma/\sqrt n`, 'erreur standard']], when: 'σ connu, ou grand échantillon (on remplace σ par s).', conditions: 'n ≥ 30 ou population normale avec σ connu.',
      clues: '« écart-type de la population σ = … », « n = 36 », « n = 64 ».', example: r`$120\pm1{,}96\times\frac{18}{6}=[114{,}12;125{,}88]$.`, mistakes: ['Utiliser σ au lieu de σ/√n.'], confuseWith: 'f2-ci-t',
    },
    {
      id: 'f2-ci-t', name: 'IC de μ — σ inconnu, petit n (Student)', priority: 'A', latex: r`\bar x\pm t_{n-1;\,1-\alpha/2}\,\frac{s}{\sqrt n}`,
      symbols: [[r`t_{n-1;1-\alpha/2}`, 'quantile de Student à n − 1 ddl'], ['s', 'écart-type corrigé']], when: 'n < 30, σ inconnu.', conditions: 'Population supposée normale.',
      clues: '« échantillon de 10 commandes », « on suppose une loi normale », σ non donné.', example: r`$20\pm2{,}262\times\frac{1{,}633}{\sqrt{10}}=[18{,}83;21{,}17]$.`, mistakes: ['ddl = n au lieu de n − 1.', 'Prendre 1,96 pour un petit n.'], confuseWith: 'f2-ci-z',
    },
    {
      id: 'f2-fpc', name: 'Coefficient d’exhaustivité', priority: 'A', latex: r`C=\sqrt{\frac{N-n}{N-1}}\qquad E=z\,\frac{s}{\sqrt n}\,C`,
      symbols: [['N', 'taille de la population'], ['n', 'taille de l’échantillon']], when: 'Population finie, tirage sans remise.', conditions: 'N connu ; utile si n/N ≥ 5 %.',
      clues: '« la plateforme compte exactement 500 clients », « sans remise ».', example: r`$\sqrt{464/499}=0{,}9644$.`, mistakes: ['L’appliquer quand la population est infinie.'],
    },
    {
      id: 'f2-ci-p', name: 'IC d’une proportion', priority: 'B', latex: r`p\pm z_{\alpha/2}\sqrt{\frac{p(1-p)}{n}}`,
      symbols: [['p', 'proportion observée x/n']], when: 'KPI qualitatif (satisfaction, conversion).', conditions: 'n grand (np et n(1 − p) ≥ 5).',
      clues: '« sur 400 clients, 300 sont satisfaits ».', example: r`$0{,}75\pm0{,}0424$.`, mistakes: ['Pourcentage au lieu de proportion.'],
    },
    {
      id: 'f2-ci-p2', name: 'IC d’une différence de proportions', priority: 'B', latex: r`(p_1-p_2)\pm z\sqrt{\frac{p_1(1-p_1)}{n_1}+\frac{p_2(1-p_2)}{n_2}}`,
      symbols: [[r`p_1,p_2`, 'proportions des deux groupes']], when: 'A/B testing.', conditions: 'Échantillons indépendants.',
      clues: '« campagne A : 200 succès / 500 ; campagne B : 150 / 500 ».', example: r`$0{,}10\pm1{,}96\times0{,}030$.`, mistakes: ['Conclure sans regarder si 0 est dans l’intervalle.'],
    },
    {
      id: 'f2-ci-var', name: 'IC de la variance', priority: 'B', latex: r`\frac{(n-1)S^2}{\chi^2_{1-\alpha/2;\,n-1}}<\sigma^2<\frac{(n-1)S^2}{\chi^2_{\alpha/2;\,n-1}}`,
      symbols: [[r`\chi^2_{1-\alpha/2}`, 'grand quantile (χ² sup)'], [r`\chi^2_{\alpha/2}`, 'petit quantile (χ² inf)']], when: 'Estimer une dispersion (population normale).', conditions: 'Population normale ; n − 1 ddl.',
      clues: '« estimer la variance par intervalle », « l’écart-type de la production ».', example: r`$[375/27{,}488;\ 375/6{,}262]=[13{,}64;59{,}89]$.`, mistakes: ['Quantiles non inversés.'],
    },
    {
      id: 'f2-n', name: 'Taille d’échantillon', priority: 'B', latex: r`n=\frac{z^2\sigma^2}{E^2}\qquad n=\frac{z^2p(1-p)}{E^2}`,
      symbols: [['E', 'marge d’erreur souhaitée']], when: 'Planifier une enquête.', conditions: 'Arrondir à l’entier supérieur.',
      clues: '« quelle taille d’échantillon pour une marge de … ».', example: r`$1{,}96^2\times25/1=96{,}04\Rightarrow97$.`, mistakes: ['Arrondir vers le bas.'],
    },
    {
      id: 'f2-mle', name: 'Estimateurs du maximum de vraisemblance (loi normale)', priority: 'B', latex: r`\hat\mu=\bar x\qquad \hat\sigma^2=\frac1n\sum(x_i-\bar x)^2`,
      symbols: [['L', r`vraisemblance $\prod f(x_i)$`], [r`\ell`, 'log-vraisemblance ln L']], when: '« estimateur du maximum de vraisemblance ».', conditions: 'Observations indépendantes.',
      clues: '« construire la fonction de vraisemblance », « dériver ».', example: r`$x=4;6$ ⇒ $\hat\mu=5$, $\hat\sigma^2=1$.`, mistakes: ['Diviser par n − 1 pour l’EMV (c’est n).'],
    },
  ],
  practice: {
    title: 'Durée des sessions sur une application',
    context: r`*(Exercice d’entraînement généré par StatLab — pas un exercice du professeur.)*

Une start-up mesure la durée d’utilisation (en minutes) de son application sur un échantillon aléatoire de $n=16$ utilisateurs. On suppose la durée **normalement distribuée**. Résultats :
$$\sum x=480\qquad \sum x^2=14\,640$$`,
    questions: [
      {
        id: 'p2-1', concept: 'c2-point', prompt: 'Donne l’estimation ponctuelle de la durée moyenne.', hint: 'Σx / n.', answer: { type: 'number', value: 30, tol: 0.001, unit: 'min' },
        correction: { asked: 'Estimation ponctuelle de μ.', recognize: '« estimation ponctuelle » ⇒ une seule valeur : x̄.', formula: r`$\bar x=\frac{\sum x}{n}$`, substitution: '480/16', steps: ['480/16 = 30'], result: 'x̄ = 30 min', exam: r`$\hat\mu=\bar x=\frac{480}{16}=30$ min.`, mistakes: ['Donner un intervalle alors qu’on demande une estimation ponctuelle.'] },
      },
      {
        id: 'p2-2', concept: 'c2-point', prompt: r`Donne l’estimation sans biais de la variance $s^2$.`, hint: r`$s^2=\frac{\sum x^2-(\sum x)^2/n}{n-1}$.`, answer: { type: 'number', value: 16, tol: 0.01, unit: 'min²' },
        correction: {
          asked: 'Variance corrigée à partir de Σx et Σx².', recognize: '« sans biais » + données agrégées ⇒ formule développée.', formula: r`$s^2=\frac{\sum x^2-\frac{(\sum x)^2}{n}}{n-1}$`, substitution: r`$\frac{14640-\frac{480^2}{16}}{15}$`,
          steps: ['480² = 230 400 ; 230 400/16 = 14 400', '14 640 − 14 400 = 240', '240/15 = 16'], result: 's² = 16 min² ; s = 4 min', exam: r`$s^2=\frac{14640-480^2/16}{15}=\frac{240}{15}=16$ min², d’où $s=4$ min.`, mistakes: ['Calculer 14 640 − 480 (confusion Σx² et Σx).'],
          calc: { mode: 'NORMAL', steps: [{ keys: ['(', '14640', '−', '480', 'x²', '÷', '16', ')', '÷', '15', '='] }], expected: '16', interpretation: 's² = 16 ; √16 = 4.' },
        },
      },
      {
        id: 'p2-3', concept: 'c2-ci-mean', prompt: 'Quelle loi utiliser pour l’IC à 95 % de μ ?', hint: 'n = 16, σ inconnu, population normale.',
        answer: { type: 'choice', options: ['Loi normale, z = 1,96', 'Student à 16 ddl', 'Student à 15 ddl', 'Khi-deux à 15 ddl'], correct: 2 },
        correction: { asked: 'Le choix de la loi.', recognize: 'n < 30 + σ inconnu + normalité ⇒ Student, ddl = n − 1.', formula: '$t_{n-1;0,975}$', substitution: 'ddl = 16 − 1 = 15', steps: ['Table de Student, ligne 15, colonne 0,975 (bilatéral 5 %) : 2,131'], result: 'Student à 15 ddl, t = 2,131', exam: 'L’échantillon est petit (n = 16 < 30), σ est inconnu et la population est normale : on utilise la loi de Student à n − 1 = 15 ddl, t₀,₉₇₅;₁₅ = 2,131.', mistakes: ['16 ddl.'] },
      },
      {
        id: 'p2-4', concept: 'c2-ci-mean', prompt: 'Calcule la borne INFÉRIEURE de l’IC à 95 % de μ (3 décimales).', hint: r`$30-2{,}131\times4/\sqrt{16}$.`, answer: { type: 'number', value: 27.869, tol: 0.005 },
        correction: {
          asked: 'IC de μ, petit échantillon.', recognize: 'Voir question précédente : Student 15 ddl.', formula: r`$\bar x\pm t\frac{s}{\sqrt n}$`, substitution: r`$30\pm2{,}131\times\frac{4}{\sqrt{16}}$`,
          steps: ['Erreur standard = 4/4 = 1', 'E = 2,131 × 1 = 2,131', 'Bornes : 30 − 2,131 = 27,869 ; 30 + 2,131 = 32,131'], result: 'IC₉₅ % = [27,869 ; 32,131] min',
          exam: r`$IC_{95\%}=\bar x\pm t_{15;0,975}\frac{s}{\sqrt n}=30\pm2{,}131\times\frac{4}{4}=[27{,}87\,;\,32{,}13]$ min. Avec un niveau de confiance de 95 %, la durée moyenne d’utilisation est comprise entre 27,87 et 32,13 minutes.`,
          mistakes: ['Utiliser 1,96.', 'Diviser s par n au lieu de √n.'],
          calc: { mode: 'NORMAL', steps: [{ keys: ['30', '−', '2.131', '×', '4', '÷', '√', '16', '='] }, { keys: ['30', '+', '2.131', '×', '4', '÷', '√', '16', '='] }], expected: '27,869 puis 32,131', interpretation: 'Bornes inférieure et supérieure.' },
        },
      },
      {
        id: 'p2-5', concept: 'c2-ci-mean', prompt: r`Si on savait que $\sigma=5$ min, quelle serait la marge d’erreur à 95 % ?`, hint: 'σ connu ⇒ Z = 1,96 ; E = 1,96 × 5/4.', answer: { type: 'number', value: 2.45, tol: 0.005 },
        correction: { asked: 'Marge d’erreur avec σ connu.', recognize: '« σ = 5 » donné ⇒ loi normale.', formula: r`$E=z\frac{\sigma}{\sqrt n}$`, substitution: r`$1{,}96\times\frac{5}{4}$`, steps: ['5/4 = 1,25', '1,96 × 1,25 = 2,45'], result: 'E = 2,45 min ⇒ IC = [27,55 ; 32,45]', exam: r`$\sigma$ connu : $E=1{,}96\times\frac{5}{\sqrt{16}}=2{,}45$ ; $IC_{95\%}=[27{,}55\,;\,32{,}45]$ min.`, mistakes: ['Prendre Student alors que σ est connu.'] },
      },
      {
        id: 'p2-6', concept: 'c2-fpc', prompt: r`L’application n’a que $N=200$ utilisateurs et l’échantillon est tiré sans remise. Calcule le coefficient d’exhaustivité $C$ (4 décimales).`, hint: '√((N − n)/(N − 1)).', answer: { type: 'number', value: 0.9616, tol: 0.0005 },
        correction: { asked: 'Le facteur de correction.', recognize: 'N connu + sans remise.', formula: r`$C=\sqrt{\frac{N-n}{N-1}}$`, substitution: r`$\sqrt{\frac{184}{199}}$`, steps: ['184/199 = 0,92462', '√0,92462 = 0,9616'], result: 'C ≈ 0,9616', exam: r`$C=\sqrt{\frac{200-16}{200-1}}=\sqrt{\frac{184}{199}}\approx0{,}9616$.`, mistakes: ['√(184/200).'], calc: { mode: 'NORMAL', steps: [{ keys: ['√', '184', 'a/b', '199', '='] }], expected: '0,96158…', interpretation: 'La marge d’erreur est multipliée par 0,9616.' } },
      },
      {
        id: 'p2-7', concept: 'c2-prop', prompt: 'Sur 400 utilisateurs, 120 ont souscrit à la version premium. Donne la marge d’erreur de l’IC à 95 % de la proportion (4 décimales).', hint: 'p = 0,30 ; E = 1,96 √(p(1 − p)/n).', answer: { type: 'number', value: 0.0449, tol: 0.0005 },
        correction: { asked: 'Marge d’erreur pour une proportion.', recognize: 'Variable qualitative (souscrit / non).', formula: r`$E=z\sqrt{\frac{p(1-p)}{n}}$`, substitution: r`$1{,}96\sqrt{\frac{0{,}3\times0{,}7}{400}}$`, steps: ['0,3 × 0,7 = 0,21', '0,21/400 = 0,000525', '√0,000525 = 0,022913', '× 1,96 = 0,0449'], result: 'E ≈ 0,0449 ⇒ IC = [25,51 % ; 34,49 %]', exam: r`$p=0{,}30$ ; $E=1{,}96\sqrt{\frac{0{,}3\times0{,}7}{400}}\approx0{,}0449$ ; $IC_{95\%}=[0{,}2551\,;\,0{,}3449]$.`, mistakes: ['Oublier la racine.'] },
      },
      {
        id: 'p2-8', concept: 'c2-var', prompt: r`IC à 95 % de $\sigma^2$ (n = 16, $s^2=16$) : calcule la borne INFÉRIEURE. On donne $\chi^2_{0,975;15}=27{,}488$ et $\chi^2_{0,025;15}=6{,}262$.`, hint: 'Numérateur (n − 1)s² = 240, divisé par le GRAND quantile.', answer: { type: 'number', value: 8.731, tol: 0.005 },
        correction: { asked: 'IC d’une variance.', recognize: '« variance » + population normale ⇒ χ² à n − 1 ddl.', formula: r`$\left[\frac{(n-1)s^2}{\chi^2_{sup}};\frac{(n-1)s^2}{\chi^2_{inf}}\right]$`, substitution: r`$\left[\frac{240}{27{,}488};\frac{240}{6{,}262}\right]$`, steps: ['(n − 1)s² = 15 × 16 = 240', '240/27,488 = 8,731', '240/6,262 = 38,326'], result: 'σ² ∈ [8,731 ; 38,326] ; σ ∈ [2,955 ; 6,191]', exam: r`$IC_{95\%}(\sigma^2)=\left[\frac{240}{27{,}488};\frac{240}{6{,}262}\right]=[8{,}73\,;\,38{,}33]$ min².`, mistakes: ['Diviser par 6,262 pour la borne inférieure.'] },
      },
      {
        id: 'p2-9', concept: 'c2-n', prompt: r`Avec $\sigma=5$ min, combien d’utilisateurs faut-il interroger pour une marge d’erreur de 1 minute à 95 % ?`, hint: 'n = z²σ²/E² puis arrondir au-dessus.', answer: { type: 'number', value: 97, tol: 0 },
        correction: { asked: 'Taille d’échantillon.', recognize: '« combien faut-il interroger » + marge fixée.', formula: r`$n=\frac{z^2\sigma^2}{E^2}$`, substitution: r`$\frac{1{,}96^2\times25}{1^2}$`, steps: ['1,96² = 3,8416', '× 25 = 96,04', 'arrondi supérieur : 97'], result: 'n = 97', exam: r`$n=\frac{1{,}96^2\times5^2}{1^2}=96{,}04$, soit au moins 97 utilisateurs.`, mistakes: ['Répondre 96.'] },
      },
    ],
  },
}
