<script setup>
import StepMarker from '@/components/case/StepMarker.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ul
    class="feature-grid"
    :class="{ 'has-dots': block.dots }"
    :style="{ '--cols': block.columns || 3 }"
  >
    <li v-for="item in block.items" :key="item.title" class="feature">
      <StepMarker v-if="block.dots" />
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

/* Narrower gutters than the plain grid: the design runs the rules close enough
   that the four steps still read as one band. */
.has-dots {
  gap: var(--space-3);
}

.feature {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

/* Explicit margins, not a column gap: the design spaces marker-to-title and
   title-to-body differently. */
.has-dots .feature {
  gap: 0;
}

.has-dots .feature-title {
  margin-bottom: var(--space-3);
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
