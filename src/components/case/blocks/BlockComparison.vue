<script setup>
import StatusTag from '@/components/ui/StatusTag.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ul class="comparison">
    <li
      v-for="option in block.options"
      :key="option.title"
      class="option"
      :class="{ 'is-chosen': option.chosen }"
    >
      <header class="option-head">
        <h3 class="option-title">{{ option.title }}</h3>
        <StatusTag :tone="option.chosen ? 'accent' : 'muted'">{{ option.tag }}</StatusTag>
      </header>
      <div class="thumb" aria-hidden="true">
        <span class="bar bar--wide"></span>
        <span class="bar"></span>
        <span class="bar bar--short"></span>
        <span class="bar"></span>
      </div>
      <p class="option-text">{{ option.text }}</p>
      <p v-if="option.outcome" class="option-outcome">{{ option.outcome }}</p>
    </li>
  </ul>
</template>

<style scoped>
.comparison {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-3);
}

.option {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}

.option.is-chosen {
  border-color: var(--color-accent);
}

.option-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
}

.option-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--color-ink);
}

.thumb {
  display: flex;
  flex-direction: column;
  gap: 6px;
  justify-content: center;
  aspect-ratio: 16 / 9;
  padding: var(--space-3);
  background: var(--color-bg-subtle);
}

.bar {
  height: 8px;
  border-radius: 2px;
  background: rgba(43, 43, 40, 0.14);
  width: 100%;
}

.bar--wide {
  width: 60%;
  background: rgba(43, 43, 40, 0.22);
}

.bar--short {
  width: 40%;
}

.option-text {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-secondary);
}

.option-outcome {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
  margin-top: auto;
}

@media (max-width: 768px) {
  .comparison {
    grid-template-columns: 1fr;
  }
}
</style>
