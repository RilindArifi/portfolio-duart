<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ul class="rows">
    <li v-for="item in block.items" :key="item.title" class="row">
      <h3 class="row-title">{{ item.title }}</h3>
      <p class="row-text">{{ item.text }}</p>
    </li>
  </ul>
</template>

<style scoped>
/* Each row carries the line above it, so the list opens with one and does not
   leave a trailing line sitting against the next section's rule. */
.row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: var(--space-4) var(--space-4) var(--space-4) 0;
  border-top: 1px solid var(--color-border);
}

.row-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--color-ink);
}

.row-text {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
  max-width: var(--measure-prose);
}
</style>
