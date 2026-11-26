<script setup>
import StatusTag from '@/components/ui/StatusTag.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ul class="states">
    <li v-for="item in block.items" :key="item.when" class="state">
      <header class="state-head">
        <h3 class="state-when">{{ item.when }}</h3>
        <StatusTag>{{ item.state }}</StatusTag>
      </header>
      <div class="grid-thumb" aria-hidden="true">
        <span v-for="n in 18" :key="n" class="cell" :class="{ 'is-filled': n % 3 === 1 }"></span>
      </div>
      <p class="state-text">{{ item.text }}</p>
    </li>
  </ul>
</template>

<style scoped>
.states {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-3);
}

.state {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}

.state-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
}

.state-when {
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--color-ink);
}

.grid-thumb {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
  padding: var(--space-3);
  background: var(--color-bg-subtle);
}

.cell {
  height: 10px;
  border-radius: 2px;
  background: rgba(43, 43, 40, 0.1);
}

.cell.is-filled {
  background: var(--color-tint-violet);
  opacity: 0.55;
}

.state-text {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .states {
    grid-template-columns: 1fr;
  }
}
</style>
