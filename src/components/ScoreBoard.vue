<template>
  <div class="scoreboard">
    <div class="stat">
      <span class="label">Niveau</span>
      <span class="value">{{ level }}</span>
    </div>
    <div class="stat">
      <span class="label">Score</span>
      <span class="value">{{ score }}</span>
    </div>
    <div class="stat">
      <span class="label">Meilleur</span>
      <span class="value best">{{ bestScore }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  level: { type: Number, required: true },
  score: { type: Number, required: true },
  bestScore: { type: Number, required: true },
})
</script>

<style scoped>
.scoreboard {
  display: flex;
  justify-content: center;
  gap: clamp(16px, 6vw, 48px);
  padding: 14px 20px;
  background: var(--surface);
  border-radius: var(--radius-lg);
  width: min(94vw, 480px);
  margin: 0 auto;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.value {
  font-size: 1.4rem;
  font-weight: 700;
}

.value.best {
  color: var(--accent-2);
}
</style>
