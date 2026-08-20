<template>
  <button
    class="cell"
    :class="status"
    :disabled="disabled"
    :aria-label="`case ${index + 1}`"
    @click="$emit('select', index)"
  />
</template>

<script setup>
defineProps({
  index: { type: Number, required: true },
  // 'default' | 'highlight' | 'found' | 'wrong'
  status: { type: String, default: 'default' },
  disabled: { type: Boolean, default: false },
})
defineEmits(['select'])
</script>

<style scoped>
.cell {
  aspect-ratio: 1 / 1;
  width: 100%;
  border: none;
  border-radius: var(--radius-md);
  background: var(--cell-bg);
  cursor: pointer;
  transition: transform 0.15s ease, background 0.25s ease, box-shadow 0.25s ease;
  padding: 0;
}

.cell:hover:not(:disabled) {
  transform: translateY(-3px);
  filter: brightness(1.1);
}
.cell:active:not(:disabled) {
  transform: scale(0.94);
}
.cell:disabled {
  cursor: default;
}

.cell.highlight {
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  box-shadow: 0 0 26px var(--accent-glow);
  animation: pop 0.35s ease;
}

.cell.found {
  background: linear-gradient(135deg, var(--success), #10b981);
  box-shadow: 0 0 20px var(--success-glow);
  animation: pop 0.3s ease;
}

.cell.wrong {
  background: linear-gradient(135deg, var(--danger), #dc2626);
  box-shadow: 0 0 26px var(--danger-glow);
  animation: shake 0.4s ease;
}

@keyframes pop {
  0% {
    transform: scale(0.8);
  }
  60% {
    transform: scale(1.06);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  20%,
  60% {
    transform: translateX(-6px);
  }
  40%,
  80% {
    transform: translateX(6px);
  }
}
</style>
