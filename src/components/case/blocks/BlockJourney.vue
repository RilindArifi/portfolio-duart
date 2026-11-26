<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ol class="journey" :style="{ '--cols': block.stages.length }">
    <li v-for="stage in block.stages" :key="stage.title" class="stage">
      <span class="dot" aria-hidden="true"></span>
      <h3 class="stage-title">{{ stage.title }}</h3>
      <p class="stage-text">{{ stage.text }}</p>
      <p v-if="stage.pain" class="stage-pain">{{ stage.pain }}</p>
    </li>
  </ol>
</template>

<style scoped>
.journey {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: var(--space-4);
  list-style: none;
  margin: 0;
  padding: 0;
}

.stage {
  display: flex;
  flex-direction: column;
  gap: 6px;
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

.stage-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--color-ink);
  line-height: var(--leading-snug);
}

.stage-text {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
}

.stage-pain {
  margin-top: var(--space-2);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-danger);
}

@media (max-width: 900px) {
  .journey {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .journey {
    grid-template-columns: 1fr;
  }
}
</style>
