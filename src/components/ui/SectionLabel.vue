<script setup>
defineProps({
  as: { type: String, default: 'span' },
})
</script>

<template>
  <component :is="as" class="section-label"><slot /></component>
</template>

<style scoped>
/* The design writes these as plain muted text at body size — the eyebrow above
   a heading, the keys over the meta values. It keeps mono capitals for the
   header logo and for the Rejected/Chosen tags, and nowhere else. */
.section-label {
  display: block;
  font-size: var(--text-body);
  line-height: var(--leading-normal);
  color: var(--color-text-secondary);
}
</style>
