import { reactive, computed } from 'vue'

const BEST_SCORE_KEY = 'memory-grid-best-score'

export const PHASES = {
  IDLE: 'idle',
  MEMORIZE: 'memorize',
  PLAYING: 'playing',
  LEVEL_COMPLETE: 'level-complete',
  GAME_OVER: 'game-over',
}

function loadBestScore() {
  const stored = localStorage.getItem(BEST_SCORE_KEY)
  return stored ? parseInt(stored, 10) || 0 : 0
}

// Mélange de Fisher-Yates puis on garde les "count" premiers indices
function pickRandomCells(count, total) {
  const indices = Array.from({ length: total }, (_, i) => i)
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return new Set(indices.slice(0, count))
}

// --- Réglages de difficulté par niveau ---
// La grille grandit tous les 4 niveaux (max 7x7)
function getGridSizeForLevel(level) {
  return Math.min(4 + Math.floor((level - 1) / 4), 7)
}
// Une case de plus à mémoriser à chaque niveau, plafonnée à 60% de la grille
function getCellsToMemorizeForLevel(level, gridSize) {
  const total = gridSize * gridSize
  const count = 3 + (level - 1)
  return Math.min(count, Math.floor(total * 0.6))
}
// Le temps de mémorisation diminue, avec un plancher pour rester jouable
function getMemorizeDuration(level) {
  return Math.max(3200 - (level - 1) * 180, 1000)
}

export function useGame() {
  const state = reactive({
    phase: PHASES.IDLE,
    level: 1,
    score: 0,
    bestScore: loadBestScore(),
    isNewBest: false,
    gridSize: 4,
    targetCells: new Set(),
    foundCells: new Set(),
    wrongCell: null,
    memorizeDuration: 3000,
  })

  const totalCells = computed(() => state.gridSize * state.gridSize)

  let memorizeTimer = null

  function startLevel(level) {
    clearTimeout(memorizeTimer)
    state.level = level
    state.gridSize = getGridSizeForLevel(level)

    const total = state.gridSize * state.gridSize
    const count = getCellsToMemorizeForLevel(level, state.gridSize)
    state.memorizeDuration = getMemorizeDuration(level)
    state.targetCells = pickRandomCells(count, total)
    state.foundCells = new Set()
    state.wrongCell = null
    state.phase = PHASES.MEMORIZE

    memorizeTimer = setTimeout(() => {
      state.phase = PHASES.PLAYING
    }, state.memorizeDuration)
  }

  function startGame() {
    state.score = 0
    state.isNewBest = false
    startLevel(1)
  }

  function updateBestScore() {
    if (state.score > state.bestScore) {
      state.bestScore = state.score
      state.isNewBest = true
      localStorage.setItem(BEST_SCORE_KEY, String(state.bestScore))
    }
  }

  function handleCellClick(index) {
    if (state.phase !== PHASES.PLAYING) return
    if (state.foundCells.has(index)) return

    if (state.targetCells.has(index)) {
      state.foundCells = new Set(state.foundCells).add(index)
      state.score += 10

      if (state.foundCells.size === state.targetCells.size) {
        state.score += 50 // bonus de fin de niveau
        updateBestScore()
        state.phase = PHASES.LEVEL_COMPLETE
      }
    } else {
      state.wrongCell = index
      updateBestScore()
      state.phase = PHASES.GAME_OVER
    }
  }

  function nextLevel() {
    startLevel(state.level + 1)
  }

  function resetToStart() {
    clearTimeout(memorizeTimer)
    state.phase = PHASES.IDLE
    state.level = 1
    state.score = 0
    state.isNewBest = false
    state.targetCells = new Set()
    state.foundCells = new Set()
    state.wrongCell = null
  }

  return {
    state,
    totalCells,
    startGame,
    handleCellClick,
    nextLevel,
    resetToStart,
  }
}
