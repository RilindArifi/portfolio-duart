<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  study: { type: Object, required: true },
})
</script>

<template>
  <RouterLink :to="`/work/${study.slug}`" class="next" :class="`next--${study.accent || 'cream'}`">
    <span class="next-copy">
      <span class="next-label">Next case study</span>
      <span class="next-title">{{ study.title }}</span>
    </span>
    <span class="next-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </span>
  </RouterLink>
</template>

<style scoped>
/* The design runs this panel to the outer edge, like the cover, and sets the
   copy in the lower half of a 220px tile. */
.next {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  min-height: 220px;
  padding: var(--space-5);
  margin-top: var(--space-7);
}

/* The saturated accents carry white copy; the warm tint keeps ink. */
.next {
  --next-ink: #fff;
  --next-label-ink: rgba(255, 255, 255, 0.72);
}

.next--violet {
  background: var(--gradient-violet);
}

.next--green {
  background: var(--gradient-green);
}

.next--cream {
  background: var(--color-tint-cream);
  --next-ink: var(--color-ink);
  --next-label-ink: var(--color-text-secondary);
}

.next-copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.next-label {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--next-label-ink);
}

/* Sans and heavier than the headings around it — the panel reads as a tile,
   not as another section heading. */
.next-title {
  font-size: var(--text-h2);
  font-weight: var(--weight-semibold);
  line-height: var(--leading-tight);
  color: var(--next-ink);
}

.next-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-pill);
  background: var(--color-dark);
  color: #fff;
  flex: none;
  transition: transform 0.2s ease;
}

.next:hover .next-arrow {
  transform: translateX(4px);
}

@media (max-width: 640px) {
  .next {
    min-height: 160px;
    padding: var(--space-4);
  }
}
</style>
