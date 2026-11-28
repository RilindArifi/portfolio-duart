<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ol class="decisions">
    <li v-for="(item, index) in block.items" :key="item.title" class="decision">
      <span class="index">Decision {{ String(index + 1).padStart(2, '0') }}</span>
      <div class="body">
        <h3 class="decision-title">{{ item.title }}</h3>
        <p class="decision-text">{{ item.text }}</p>
        <p v-if="item.why" class="note"><strong>Why:</strong> {{ item.why }}</p>
        <p v-if="item.tradeoff" class="note"><strong>Trade-off:</strong> {{ item.tradeoff }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.decisions {
  border-top: 1px solid var(--color-border);
  list-style: none;
  margin: 0;
  padding: 0;
}

.decision {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-5) 0;
  border-bottom: 1px solid var(--color-border);
}

.index {
  font-size: var(--text-label);
  line-height: 15px;
  color: var(--color-text-secondary);
  padding-top: 5px;
}

.body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.decision-title {
  font-size: var(--text-body);
  font-weight: var(--weight-medium);
  color: var(--color-ink);
}

.decision-text,
.note {
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: var(--measure-prose);
}

.note strong {
  font-weight: var(--weight-medium);
  color: var(--color-text-primary);
}

@media (max-width: 640px) {
  .decision {
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }
}
</style>
