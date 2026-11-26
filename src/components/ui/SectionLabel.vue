<script setup>
defineProps({
  as: { type: String, default: 'span' },
})
</script>

<template>
  <component :is="as" class="t-label section-label"><slot /></component>
</template>

<style scoped>
.section-label {
  display: block;
}
</style>
