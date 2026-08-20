<template>
  <div class="overlay">
    <div class="card">
      <div class="badge">💥</div>
      <h2>Game Over</h2>
      <p class="reached">Niveau atteint : <strong>{{ level }}</strong></p>

      <div class="scores">
        <div>
          <span class="label">Score</span>
          <span class="value">{{ score }}</span>
        </div>
        <div>
          <span class="label">Meilleur</span>
          <span class="value best">{{ bestScore }}</span>
        </div>
      </div>

      <p v-if="isNewBest" class="new-best">🎉 Nouveau meilleur score !</p>

      <button class="btn" @click="$emit('restart')">Recommencer</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  level: { type: Number, required: true },
  score: { type: Number, required: true },
  bestScore: { type: Number, required: true },
  isNewBest: { type: Boolean, default: false },
})
defineEmits(['restart'])
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(11, 11, 20, 0.78);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  padding: 20px;
}

.card {
  background: var(--surface);
  border-radius: var(--radius-lg);
  padding: 36px 32px;
  text-align: center;
  max-width: 340px;
  width: 100%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(251, 90, 90, 0.25);
}

.badge {
  font-size: 2.6rem;
  margin-bottom: 8px;
}

h2 {
  margin: 0 0 6px;
  font-size: 1.7rem;
  color: var(--danger);
}

.reached {
  color: var(--text-secondary);
  margin: 0 0 18px;
}

.scores {
  display: flex;
  justify-content: center;
  gap: 32px;
  margin-bottom: 8px;
}

.scores div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.value {
  font-size: 1.3rem;
  font-weight: 700;
}

.value.best {
  color: var(--accent-2);
}

.new-best {
  color: var(--accent-2);
  font-weight: 600;
  margin: 12px 0 4px;
}

.btn {
  margin-top: 18px;
}
</style>
