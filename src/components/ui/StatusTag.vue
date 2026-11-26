<script setup>
defineProps({
  tone: { type: String, default: 'muted' }, // muted | accent
})
</script>

<template>
  <span class="status-tag t-label" :class="`status-tag--${tone}`"><slot /></span>
</template>

<style scoped>
.status-tag {
  display: inline-block;
  font-size: 0.625rem;
  letter-spacing: 0.1em;
}

.status-tag--accent {
  color: var(--color-accent);
}
</style>
