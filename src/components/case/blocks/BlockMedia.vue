<script setup>
import MediaPlaceholder from '@/components/ui/MediaPlaceholder.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <figure class="media-block">
    <!-- `src` means the real export has landed; the placeholder is only for the
         figures still waiting on one. -->
    <img
      v-if="block.src"
      class="media-image"
      :src="block.src"
      :alt="block.alt || block.title"
      loading="lazy"
    />
    <MediaPlaceholder
      v-else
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

/* The export carries its own proportions, so no aspect-ratio box here. */
.media-image {
  display: block;
  width: 100%;
  height: auto;
}

.caption {
  margin-top: 20px;
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
}

.caption strong {
  font-weight: var(--weight-medium);
  color: var(--color-text-primary);
}
</style>
