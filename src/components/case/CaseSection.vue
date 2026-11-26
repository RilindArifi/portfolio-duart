<script setup>
import CaseBlock from './CaseBlock.vue'
import SectionLabel from '@/components/ui/SectionLabel.vue'

defineProps({
  section: { type: Object, required: true },
})
</script>

<template>
  <section :id="section.id" class="case-section">
    <SectionLabel v-if="section.eyebrow">{{ section.eyebrow }}</SectionLabel>
    <h2 v-if="section.heading" class="heading t-serif">{{ section.heading }}</h2>
    <p v-if="section.lead" class="lead">{{ section.lead }}</p>

    <div v-if="section.blocks?.length" class="blocks">
      <CaseBlock v-for="(block, index) in section.blocks" :key="index" :block="block" />
    </div>
  </section>
</template>

<style scoped>
.case-section {
  padding: var(--space-7) 0;
  border-top: 1px solid var(--color-border);
  scroll-margin-top: var(--space-6);
}

.heading {
  font-size: var(--text-h2);
  margin-top: var(--space-3);
}

.lead {
  margin-top: var(--space-4);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: var(--measure-prose);
}

.blocks {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  margin-top: var(--space-6);
}

@media (max-width: 640px) {
  .case-section {
    padding: var(--space-6) 0;
  }
}
</style>
