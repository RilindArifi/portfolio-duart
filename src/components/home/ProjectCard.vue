<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import MediaPlaceholder from '@/components/ui/MediaPlaceholder.vue'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
})

const isLinked = computed(() => Boolean(props.project.slug || props.project.url))

const tag = computed(() => {
  if (props.project.slug) return RouterLink
  if (props.project.url) return 'a'
  return 'div'
})

const attrs = computed(() => {
  if (props.project.slug) return { to: `/work/${props.project.slug}` }
  if (props.project.url) return { href: props.project.url }
  return { 'aria-disabled': 'true' }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="card"
    :class="isLinked ? 'project-card' : 'project-card--soon'"
  >
    <div class="image-wrap">
      <div
        v-if="project.gradient"
        class="gradient"
        :class="`gradient--${project.gradient}`"
      />
      <img v-else-if="project.image" :src="project.image" :alt="project.title" />
      <MediaPlaceholder v-else kind="plain" tone="grey" />
    </div>
    <p class="caption">
      <span class="title">{{ project.title }}</span>
      <span class="status"> / {{ project.status }}</span>
    </p>
  </component>
</template>

<style scoped>
.card {
  display: block;
  position: relative;
}

.image-wrap {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gradient {
  width: 100%;
  height: 100%;
}

.gradient--violet {
  background: linear-gradient(135deg, #6657e4 0%, #8b7cf0 50%, #a99df5 100%);
}

.gradient--green {
  background: linear-gradient(135deg, #2f9e6d 0%, #4fb487 55%, #7ed0a6 100%);
}

.caption {
  margin-top: var(--space-3);
  font-size: var(--text-sm);
  line-height: 1.4;
}

.title {
  color: var(--color-ink);
  transition: color 0.15s ease;
}

.status {
  color: var(--color-text-muted);
}

.project-card:hover .title {
  color: var(--color-accent);
}

.project-card--soon {
  cursor: default;
}
</style>
