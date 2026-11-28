<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <aside class="callout">
    <p class="callout-label">{{ block.label || 'Key design decision' }}</p>
    <p class="callout-statement t-serif">{{ block.title }}</p>
    <p v-if="block.text" class="callout-text">{{ block.text }}</p>
  </aside>
</template>

<style scoped>
/* The design sets this apart with the accent rule and an accent label, and
   keeps the statement at body size in the serif rather than enlarging it. */
.callout {
  border-left: 2px solid var(--color-flamingo);
  padding: 26px 31px 24px;
}

/* Inter, not the mono label face — the design reserves mono for the logo. */
.callout-label {
  font-size: 12px;
  line-height: 15px;
  text-transform: uppercase;
  color: var(--color-flamingo);
  margin-bottom: 19px;
}

.callout-statement {
  font-size: var(--text-body);
  line-height: 1.27;
  font-weight: var(--weight-regular);
  margin-bottom: 18px;
}

.callout-text {
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: var(--measure-prose);
}
</style>
