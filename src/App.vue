<template>
  <div class="app">
    <header v-if="state.phase !== PHASES.IDLE" class="app-header">
      <ScoreBoard :level="state.level" :score="state.score" :best-score="state.bestScore" />
    </header>

    <main class="app-main">
      <!-- Écran d'accueil -->
      <Transition name="fade" mode="out-in">
        <StartScreen v-if="state.phase === PHASES.IDLE" :best-score="state.bestScore" @play="startGame" />

        <!-- Jeu en cours (mémorisation ou clic) -->
        <div v-else class="game-area" key="game">
          <p class="instruction">
            {{ state.phase === PHASES.MEMORIZE ? 'Mémorisez les cases en surbrillance...' : 'Cliquez sur les cases mémorisées' }}
          </p>

          <GameBoard
            :grid-size="state.gridSize"
            :phase="state.phase"
            :target-cells="state.targetCells"
            :found-cells="state.foundCells"
            :wrong-cell="state.wrongCell"
            @cell-click="handleCellClick"
          />

          <p class="progress" v-if="state.phase === PHASES.PLAYING">
            {{ state.foundCells.size }} / {{ state.targetCells.size }} trouvées
          </p>
        </div>
      </Transition>
    </main>

    <!-- Overlay de fin de niveau -->
    <LevelCompleteScreen
      v-if="state.phase === PHASES.LEVEL_COMPLETE"
      :level="state.level"
      :score="state.score"
      @next="nextLevel"
    />

    <!-- Overlay Game Over -->
    <GameOverScreen
      v-if="state.phase === PHASES.GAME_OVER"
      :level="state.level"
      :score="state.score"
      :best-score="state.bestScore"
      :is-new-best="state.isNewBest"
      @restart="resetToStart"
    />
  </div>
</template>

<script setup>
import { useGame, PHASES } from './composables/useGame'
import ScoreBoard from './components/ScoreBoard.vue'
import StartScreen from './components/StartScreen.vue'
import GameBoard from './components/GameBoard.vue'
import LevelCompleteScreen from './components/LevelCompleteScreen.vue'
import GameOverScreen from './components/GameOverScreen.vue'

const { state, startGame, handleCellClick, nextLevel, resetToStart } = useGame()
</script>

<style scoped>
.app {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  padding: 20px 16px 0;
}

.app-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
}

.game-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
}

.instruction {
  color: var(--text-secondary);
  font-size: 1rem;
  text-align: center;
  min-height: 1.4em;
  margin: 0;
}

.progress {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin: 0;
}
</style>
