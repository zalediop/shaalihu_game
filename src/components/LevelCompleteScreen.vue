<template>
  <div class="overlay">
    <div class="card">
      <div class="badge">✨</div>
      <h2>Niveau {{ level }} terminé !</h2>
      <p>Score : <strong>{{ score }}</strong></p>
      <button class="btn" @click="$emit('next')">Niveau suivant</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  level: { type: Number, required: true },
  score: { type: Number, required: true },
})
defineEmits(['next'])
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(11, 11, 20, 0.72);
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
}

.badge {
  font-size: 2.6rem;
  margin-bottom: 8px;
}

h2 {
  margin: 0 0 8px;
  font-size: 1.5rem;
}

p {
  color: var(--text-secondary);
  margin: 0 0 20px;
}

p strong {
  color: var(--success);
}
</style>
