<script setup>
import MediaPlaceholder from '@/components/ui/MediaPlaceholder.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <figure class="media-block">
    <MediaPlaceholder
      :kind="block.kind || 'image'"
      :label="block.label"
      :title="block.title"
      :tone="block.tone || 'cream'"
      :ratio="block.ratio || '16 / 9'"
    />
    <figcaption v-if="block.caption" class="caption">
      <strong v-if="block.caption.lead">{{ block.caption.lead }}</strong>
      {{ block.caption.text }}
    </figcaption>
  </figure>
</template>

<style scoped>
.media-block {
  margin: 0;
}

.caption {
  margin-top: var(--space-3);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
}

.caption strong {
  font-weight: var(--weight-medium);
  color: var(--color-text-primary);
}
</style>
