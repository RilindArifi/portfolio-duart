<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import MediaPlaceholder from '@/components/ui/MediaPlaceholder.vue'
import ProjectPasswordModal from '@/components/access/ProjectPasswordModal.vue'
import { useProjectAccess } from '@/composables/useProjectAccess'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
})

const router = useRouter()
const { hasAccess, isProjectLocked } = useProjectAccess()

const locked = computed(
  () =>
    Boolean(props.project.slug) &&
    isProjectLocked(props.project.slug) &&
    !hasAccess(props.project.slug),
)

const isLinked = computed(() => Boolean(props.project.slug || props.project.url))

const showModal = ref(false)

const tag = computed(() => {
  if (locked.value) return 'button'
  if (props.project.slug) return RouterLink
  if (props.project.url) return 'a'
  return 'div'
})

const attrs = computed(() => {
  if (locked.value) {
    return {
      type: 'button',
      'aria-label': `${props.project.title} — private, enter a code to view`,
      onClick: () => {
        showModal.value = true
      },
    }
  }
  if (props.project.slug) return { to: `/work/${props.project.slug}` }
  if (props.project.url) return { href: props.project.url }
  return { 'aria-disabled': 'true' }
})

function handleUnlocked() {
  showModal.value = false
  router.push(`/work/${props.project.slug}`)
}
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="card"
    :class="isLinked ? 'project-card' : 'project-card--soon'"
  >
    <div class="image-wrap">
      <div v-if="project.gradient" class="gradient" :class="`gradient--${project.gradient}`" />
      <img v-else-if="project.image" :src="project.image" :alt="project.title" />
      <MediaPlaceholder v-else kind="plain" tone="grey" />

      <span v-if="locked" class="lock-badge">
        <svg viewBox="0 0 12 14" width="11" height="13" aria-hidden="true">
          <rect x="1" y="6" width="10" height="7" rx="1.2" fill="currentColor" />
          <path
            d="M3.4 6V4a2.6 2.6 0 0 1 5.2 0v2"
            fill="none"
            stroke="currentColor"
            stroke-width="1.3"
          />
        </svg>
        Private
      </span>
    </div>
    <p class="caption">
      <span class="title">{{ project.title }}</span>
      <span class="status"> / {{ project.status }}</span>
    </p>
  </component>

  <ProjectPasswordModal
    v-if="showModal"
    :slug="project.slug"
    :title="project.title"
    @unlocked="handleUnlocked"
    @close="showModal = false"
  />
</template>

<style scoped>
.card {
  display: block;
  position: relative;
  width: 100%;
  text-align: left;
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

.lock-badge {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  font-family: var(--font-mono);
  font-size: var(--text-label);
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: var(--tracking-label);
  color: var(--color-ink);
  background: var(--color-bg);
  border-radius: var(--radius-pill);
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
