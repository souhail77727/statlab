# StatLab — Statistiques inférentielles (2e BI)

Plateforme personnelle de révision construite à partir du cours de Dr. Abir Gharbi, des feuilles d’exercices, du DS et des notes manuscrites.

## Lancer l’application

Prérequis : Node.js 20 ou plus (testé avec Node 24).

```powershell
cd statlab
npm install
npm run dev
```

Ouvre ensuite http://localhost:5173.

Version de production : `npm run build` produit le dossier `dist/`, à servir avec `npm run preview`.

## Fonctionnalités

| Espace | Contenu |
|---|---|
| Tableau de bord | Préparation globale, reprise du chapitre en cours, jours actifs de la semaine, progression par chapitre, suggestions, concepts fragiles, activité récente |
| Chapitres (1 à 4) | 6 onglets : Comprendre, Résumé (fiche cahier), Formules (KaTeX), Entraînement (questions générées et marquées comme telles), Exercices du prof (énoncés authentiques), Corrections (format examen en 9 parties) |
| Centre de révision | Recherche, filtres par chapitre et priorité, résumés, formules, erreurs fréquentes, cartes flash |
| Examen blanc | Choix des chapitres, prof seul ou mixte, 5 à 20 questions, minuteur, navigation, note sur 20, corrections |
| Calculatrice | Guide SHARP EL-W506T et calibration des touches de rappel statistique |
| Progression | Statistiques, tableau par chapitre, points faibles, recommandations, historique, réinitialisation |

La progression est stockée dans le `localStorage` du navigateur. Aucune donnée n’est envoyée sur Internet.

## Structure

```
src/
  data/        contenu : ch1–ch4.ts (cours, formules, entraînement), prof.ts (exercices authentiques), calc.ts
  store/       progress.tsx (état persistant)
  lib/         stats.ts (calculs de progression, recommandations, parsing des nombres)
  components/  ui, Layout, Rich (Markdown + KaTeX), Calc, QuestionCard, Correction, Notes, Visuals
  pages/       Dashboard, Chapters, ChapterWorkspace, Revision, Exam, CalculatorPage, ProgressPage
```

## Limites connues

- **Chapitre 5 (tests non paramétriques)** : aucun document n’a été fourni ; il apparaît comme « document manquant ».
- **Touches de rappel statistique de la SHARP** (x̄, sx, r, a, b…) : aucune notice spécifique EL-W506T n’a été trouvée. Ces séquences ne sont pas inventées : tu les calibres une fois sur la page Calculatrice. Les autres touches viennent des notices Sharp de la série WriteView.
- **Quantiles Z, t et χ²** : à lire dans les tables, la calculatrice ne les donne pas.
- **DS (test t stress / genre)** : les valeurs SPSS viennent de la correction fournie.
- **Incohérences des documents**, signalées dans l’application plutôt que corrigées en silence : s = 7,5 dans l’énoncé contre 7 dans la correction (exercice panier), arrondi de R² au chapitre 4. La correction du tableau « canal » a été rédigée par StatLab et est marquée comme telle.
- **Fichier de données de l’exercice « diet »** : absent, l’exercice est signalé.
