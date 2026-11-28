<script setup>
import StepMarker from '@/components/case/StepMarker.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ol class="journey" :style="{ '--cols': block.stages.length }">
    <li v-for="stage in block.stages" :key="stage.title" class="stage">
      <StepMarker />
      <h3 class="stage-title">{{ stage.title }}</h3>
      <p class="stage-text">{{ stage.text }}</p>
      <p v-if="stage.pain" class="stage-pain">{{ stage.pain }}</p>
    </li>
  </ol>
</template>

<style scoped>
.journey {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: var(--space-3);
  list-style: none;
  margin: 0;
  padding: 0;
}

.stage {
  display: flex;
  flex-direction: column;
}

.stage-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--color-ink);
  line-height: var(--leading-snug);
  margin-bottom: var(--space-3);
}

.stage-text {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
}

/* The design lines the pain points up across the whole row, whichever stage
   has the longest description, so they sit at the bottom of the cell with the
   design's 30px as the minimum gap. */
.stage-pain {
  margin-top: auto;
  padding-top: 30px;
  font-size: 13px;
  line-height: 20px;
  color: var(--color-flamingo);
}

@media (max-width: 900px) {
  .journey {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .journey {
    grid-template-columns: 1fr;
  }
}
</style>
