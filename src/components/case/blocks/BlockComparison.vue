<script setup>
import StatusTag from '@/components/ui/StatusTag.vue'

defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ul class="comparison">
    <li
      v-for="option in block.options"
      :key="option.title"
      class="option"
      :class="{ 'is-chosen': option.chosen }"
    >
      <header class="option-head">
        <h3 class="option-title">{{ option.title }}</h3>
        <StatusTag :tone="option.chosen ? 'accent' : 'muted'">{{ option.tag }}</StatusTag>
      </header>

      <!-- The wireframe export where there is one; the bars stand in until then. -->
      <img v-if="option.image" class="wireframe" :src="option.image" alt="" />
      <div v-else class="thumb" aria-hidden="true">
        <span class="bar bar--wide"></span>
        <span class="bar"></span>
        <span class="bar bar--short"></span>
        <span class="bar"></span>
      </div>

      <p class="option-text">{{ option.text }}</p>
      <p v-if="option.outcome" class="option-outcome">{{ option.outcome }}</p>
    </li>
  </ul>
</template>

<style scoped>
.comparison {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.option {
  display: flex;
  flex-direction: column;
  padding: 17px 20px 20px;
  border: 1px solid var(--color-hairline);
  background: var(--color-surface);
}

/* The design marks the chosen direction with the accent, not with ink. */
.option.is-chosen {
  border-color: var(--color-flamingo);
}

.option-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2);
  margin-bottom: 12px;
}

.option-title {
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  line-height: 18px;
  color: var(--color-ink);
}

.wireframe {
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: 28px;
}

.thumb {
  display: flex;
  flex-direction: column;
  gap: 6px;
  justify-content: center;
  height: 140px;
  padding: 10px 12px;
  margin-bottom: 28px;
  background: #f1f2f3;
}

.bar {
  height: 8px;
  border-radius: 3px;
  background: #e1e4e8;
  width: 100%;
}

.bar--wide {
  width: 60%;
  background: #ccd1d7;
}

.bar--short {
  width: 40%;
}

.option-text {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-primary);
  margin-bottom: 28px;
}

/* The rule follows the description at the design's 28px, in every card — it is
   not pushed to the foot, so the shorter cards simply end early and the grid
   leaves the space under them. */
.option-outcome {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-secondary);
  padding-top: 11px;
  border-top: 1px solid var(--color-hairline);
}

@media (max-width: 768px) {
  .comparison {
    grid-template-columns: 1fr;
  }
}
</style>
