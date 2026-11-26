<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <div class="statement">
    <p class="headline t-serif">{{ block.title }}</p>
    <p v-if="block.text" class="body">{{ block.text }}</p>
  </div>
</template>

<style scoped>
.statement {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.headline {
  font-size: var(--text-h3);
  line-height: var(--leading-snug);
}

.body {
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: var(--measure-prose);
}
</style>
