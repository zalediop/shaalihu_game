<template>
  <div class="board" :style="gridStyle">
    <Cell
      v-for="i in totalCells"
      :key="i - 1"
      :index="i - 1"
      :status="getStatus(i - 1)"
      :disabled="phase !== 'playing'"
      @select="onSelect"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Cell from './Cell.vue'

const props = defineProps({
  gridSize: { type: Number, required: true },
  phase: { type: String, required: true },
  targetCells: { type: Set, required: true },
  foundCells: { type: Set, required: true },
  wrongCell: { type: Number, default: null },
})
const emit = defineEmits(['cell-click'])

const totalCells = computed(() => props.gridSize * props.gridSize)

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${props.gridSize}, 1fr)`,
}))

function getStatus(index) {
  if (props.phase === 'memorize' && props.targetCells.has(index)) return 'highlight'
  if (props.foundCells.has(index)) return 'found'
  if (props.wrongCell === index) return 'wrong'
  return 'default'
}

function onSelect(index) {
  emit('cell-click', index)
}
</script>

<style scoped>
.board {
  display: grid;
  gap: clamp(6px, 1.8vw, 16px);
  width: min(94vw, 480px);
  margin: 0 auto;
}
</style>
