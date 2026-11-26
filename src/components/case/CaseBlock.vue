<script setup>
import { computed } from 'vue'
import BlockCallout from './blocks/BlockCallout.vue'
import BlockChecklist from './blocks/BlockChecklist.vue'
import BlockComparison from './blocks/BlockComparison.vue'
import BlockDecisions from './blocks/BlockDecisions.vue'
import BlockFeatureGrid from './blocks/BlockFeatureGrid.vue'
import BlockJourney from './blocks/BlockJourney.vue'
import BlockMedia from './blocks/BlockMedia.vue'
import BlockMediaGrid from './blocks/BlockMediaGrid.vue'
import BlockParagraph from './blocks/BlockParagraph.vue'
import BlockRows from './blocks/BlockRows.vue'
import BlockStatement from './blocks/BlockStatement.vue'
import BlockStates from './blocks/BlockStates.vue'
import BlockTable from './blocks/BlockTable.vue'

const registry = {
  callout: BlockCallout,
  checklist: BlockChecklist,
  comparison: BlockComparison,
  decisions: BlockDecisions,
  featureGrid: BlockFeatureGrid,
  journey: BlockJourney,
  media: BlockMedia,
  mediaGrid: BlockMediaGrid,
  paragraph: BlockParagraph,
  rows: BlockRows,
  statement: BlockStatement,
  states: BlockStates,
  table: BlockTable,
}

const props = defineProps({
  block: { type: Object, required: true },
})

const component = computed(() => {
  const resolved = registry[props.block.type]
  if (!resolved && import.meta.env.DEV) {
    console.warn(`[CaseBlock] unknown block type: "${props.block.type}"`)
  }
  return resolved || null
})
</script>

<template>
  <component :is="component" v-if="component" :block="block" />
</template>
