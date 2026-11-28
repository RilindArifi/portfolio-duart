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
/* The design's rhythm, measured from the Figma frame: 20px between sections
   plus 32px above the rule, then 32px from the rule down to the eyebrow. The
   rule is a border here, so what sits above it is margin and below it padding. */
.case-section {
  margin-top: 52px;
  padding-top: 32px;
  border-top: 1px solid var(--color-rule);
  scroll-margin-top: var(--space-4);
}

.heading {
  font-size: var(--text-h2);
  margin-top: 20px;
}

.lead {
  margin-top: 20px;
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: var(--measure-prose);
}

.blocks {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-top: 30px;
}
</style>
