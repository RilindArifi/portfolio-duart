<script setup>
defineProps({
  kind: { type: String, default: 'image' }, // image | video | plain
  label: { type: String, default: '' },
  title: { type: String, default: '' },
  ratio: { type: String, default: '16 / 9' },
  tone: { type: String, default: 'grey' }, // grey | cream | violet | green
})
</script>

<template>
  <div class="media" :class="`media--${tone}`" :style="{ aspectRatio: ratio }">
    <div v-if="kind !== 'plain'" class="media-inner">
      <span class="media-icon" :class="{ 'media-icon--play': kind === 'video' }">
        <svg v-if="kind === 'video'" viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
        <svg
          v-else
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="m4 17 5-5 4 4 3-3 4 4" />
        </svg>
      </span>
      <span v-if="label" class="media-label">{{ label }}</span>
      <span v-if="title" class="media-title">{{ title }}</span>
    </div>
  </div>
</template>

<style scoped>
.media {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.media--grey {
  background: #c7c7c7;
}

.media--cream {
  background: var(--color-tint-cream);
}

.media--violet {
  background: var(--color-tint-violet-soft);
}

.media--green {
  background: var(--color-tint-green-soft);
}

.media-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  text-align: center;
  padding: var(--space-4);
}

.media-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.75);
  color: var(--color-text-secondary);
  margin-bottom: var(--space-1);
}

.media-icon--play {
  background: var(--color-dark);
  color: #fff;
}

.media-label {
  font-family: var(--font-mono);
  font-size: var(--text-label);
  letter-spacing: var(--tracking-label);
  color: var(--color-text-muted);
}

.media-title {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}
</style>
