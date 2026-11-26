<script setup>
import { RouterLink } from 'vue-router'
import SectionLabel from '@/components/ui/SectionLabel.vue'

defineProps({
  study: { type: Object, required: true },
})
</script>

<template>
  <RouterLink :to="`/work/${study.slug}`" class="next" :class="`next--${study.accent || 'cream'}`">
    <span class="next-copy">
      <SectionLabel>Next case study</SectionLabel>
      <span class="next-title t-serif">{{ study.title }}</span>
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
.next {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-5);
  margin-top: var(--space-7);
}

.next--cream,
.next--orange {
  background: var(--color-tint-cream);
}

.next--violet {
  background: var(--color-tint-violet-soft);
}

.next--green {
  background: var(--color-tint-green-soft);
}

.next-copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.next-title {
  font-size: var(--text-h2);
}

.next-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-pill);
  background: var(--color-ink);
  color: #fff;
  flex: none;
  transition: transform 0.2s ease;
}

.next:hover .next-arrow {
  transform: translateX(4px);
}
</style>
