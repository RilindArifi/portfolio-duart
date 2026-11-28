<script setup>
defineProps({
  tone: { type: String, default: 'muted' }, // muted | accent
})
</script>

<template>
  <span class="status-tag" :class="`status-tag--${tone}`"><slot /></span>
</template>

<style scoped>
/* Inter, not the mono label face: the design keeps mono for the header logo
   alone and sets these small tags in the body font. */
.status-tag {
  display: inline-block;
  font-size: 10.5px;
  line-height: 13px;
  text-transform: uppercase;
  letter-spacing: 0.42px;
  color: var(--color-text-secondary);
  white-space: nowrap;
}

.status-tag--accent {
  color: var(--color-flamingo);
}
</style>
