<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ul
    class="feature-grid"
    :class="{ 'has-dots': block.dots }"
    :style="{ '--cols': block.columns || 3 }"
  >
    <li v-for="item in block.items" :key="item.title" class="feature">
      <span v-if="block.dots" class="dot" aria-hidden="true"></span>
      <h3 class="feature-title">{{ item.title }}</h3>
      <p class="feature-text">{{ item.text }}</p>
    </li>
  </ul>
</template>

<style scoped>
.feature-grid {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: var(--space-4);
}

.feature {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.has-dots .feature {
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-3);
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  margin-bottom: 2px;
}

.feature-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--color-ink);
  line-height: var(--leading-snug);
}

.feature-text {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
