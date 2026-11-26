<script setup>
import SectionLabel from '@/components/ui/SectionLabel.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <aside class="callout">
    <SectionLabel class="callout-label">{{ block.label || 'Key design decision' }}</SectionLabel>
    <p class="callout-statement t-serif">{{ block.title }}</p>
    <p v-if="block.text" class="callout-text">{{ block.text }}</p>
  </aside>
</template>

<style scoped>
.callout {
  border-left: 2px solid var(--color-accent);
  padding: var(--space-1) 0 var(--space-1) var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.callout-label {
  color: var(--color-accent);
}

.callout-statement {
  font-size: var(--text-h3);
  line-height: var(--leading-snug);
}

.callout-text {
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: var(--measure-prose);
}
</style>
