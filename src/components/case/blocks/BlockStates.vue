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

      <!-- The wireframe export where there is one; the cells stand in until then. -->
      <img v-if="item.image" class="wireframe" :src="item.image" alt="" />
      <div v-else class="grid-thumb" aria-hidden="true">
        <span v-for="n in 18" :key="n" class="cell" :class="{ 'is-filled': n % 3 === 1 }"></span>
      </div>

      <p class="state-text">{{ item.text }}</p>
    </li>
  </ul>
</template>

<style scoped>
/* Same card as the options above: the design draws them alike. */
.states {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.state {
  display: flex;
  flex-direction: column;
  padding: 17px 20px 20px;
  border: 1px solid var(--color-hairline);
  background: var(--color-surface);
}

.state-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: 12px;
}

.state-when {
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  line-height: 18px;
  color: var(--color-ink);
}

.wireframe {
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: 20px;
}

.grid-thumb {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
  padding: 10px 12px;
  margin-bottom: 20px;
  background: #f1f2f3;
}

.cell {
  height: 10px;
  border-radius: 3px;
  background: #e1e4e8;
}

.cell.is-filled {
  background: #b9a6c8;
}

.state-text {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-secondary);
}

@media (max-width: 768px) {
  .states {
    grid-template-columns: 1fr;
  }
}
</style>
