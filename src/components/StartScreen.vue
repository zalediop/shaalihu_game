<template>
  <div class="screen">
    <div class="badge">🧠</div>
    <h1>Shaalihu Memory Grid</h1>
    <p class="subtitle">
      Mémorisez les cases mises en évidence, puis retrouvez-les avant que le
      temps ne s'écoule. Chaque niveau devient plus difficile !
    </p>

    <div class="best" v-if="bestScore > 0">
      Meilleur score : <strong>{{ bestScore }}</strong>
    </div>

    <button class="btn" @click="$emit('play')">Jouer</button>
  </div>
</template>

<script setup>
defineProps({
  bestScore: { type: Number, default: 0 },
})
defineEmits(['play'])
</script>

<style scoped>
.screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 14px;
  padding: 32px 24px;
  max-width: 420px;
  margin: auto;
}

.badge {
  font-size: 3.2rem;
  filter: drop-shadow(0 0 20px var(--accent-glow));
}

h1 {
  margin: 0;
  font-size: 2.2rem;
  font-weight: 800;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.subtitle {
  color: var(--text-secondary);
  line-height: 1.5;
  margin: 0 0 6px;
}

.best {
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.best strong {
  color: var(--accent-2);
}

.btn {
  margin-top: 8px;
}
</style>
