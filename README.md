# Memory Grid 🧠

Jeu de mémoire de cases en Vue.js 3 (Composition API) + Vite. 100% côté client, sans backend.

## Installation

```bash
npm install
npm run dev
```

Ouvrez ensuite `http://localhost:5173`.

## Build de production

```bash
npm run build
npm run preview
```

## Déploiement sur Vercel

1. Poussez ce dossier sur un dépôt Git (GitHub/GitLab/Bitbucket).
2. Sur [vercel.com](https://vercel.com), importez le dépôt.
3. Vercel détecte automatiquement le framework Vite (grâce à `vercel.json`) :
   - Build command : `npm run build`
   - Output directory : `dist`
4. Déployez — aucune variable d'environnement n'est nécessaire.

## Structure du projet

```
src/
  components/
    Cell.vue               # Une case individuelle de la grille
    GameBoard.vue           # La grille de cases (utilise Cell.vue)
    ScoreBoard.vue          # Affichage niveau / score / meilleur score
    StartScreen.vue         # Écran d'accueil
    LevelCompleteScreen.vue # Overlay affiché entre les niveaux
    GameOverScreen.vue      # Overlay affiché en cas d'erreur
  composables/
    useGame.js               # Toute la logique du jeu (état, difficulté, règles)
  App.vue                    # Orchestration des écrans
  main.js
  style.css                  # Thème sombre + styles globaux
```

## Logique de difficulté (`useGame.js`)

- La grille commence en 4×4 et grandit tous les 4 niveaux (jusqu'à 7×7).
- Le nombre de cases à mémoriser augmente de 1 à chaque niveau.
- Le temps de mémorisation diminue progressivement (plancher à 1 seconde).
- Le meilleur score est sauvegardé dans `localStorage`.
