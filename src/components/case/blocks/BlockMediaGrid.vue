<script setup>
import MediaPlaceholder from '@/components/ui/MediaPlaceholder.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <div class="media-grid" :style="{ '--cols': block.columns || 2 }">
    <figure v-for="item in block.items" :key="item.title || item.label" class="item">
      <MediaPlaceholder
        :kind="item.kind || 'image'"
        :label="item.label"
        :title="item.title"
        :tone="item.tone || 'cream'"
        :ratio="item.ratio || '16 / 10'"
      />
      <figcaption v-if="item.caption" class="caption">
        <strong v-if="item.caption.lead">{{ item.caption.lead }}</strong>
        {{ item.caption.text }}
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.media-grid {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: var(--space-4);
}

.item {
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

@media (max-width: 768px) {
  .media-grid {
    grid-template-columns: 1fr;
  }
}
</style>
