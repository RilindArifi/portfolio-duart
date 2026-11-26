<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <p class="paragraph">
    <strong v-if="block.lead" class="lead">{{ block.lead }}</strong>
    {{ block.text }}
  </p>
</template>

<style scoped>
.paragraph {
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: var(--measure-prose);
}

.lead {
  font-weight: var(--weight-medium);
  color: var(--color-text-primary);
}
</style>
