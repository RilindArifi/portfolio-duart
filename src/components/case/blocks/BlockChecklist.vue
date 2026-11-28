<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ul class="checklist" :class="{ 'checklist--dim': block.dim }">
    <li v-for="item in block.items" :key="item" class="check-row">
      <svg class="tick" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <circle cx="8" cy="8" r="8" fill="var(--color-brand-tint)" />
        <path d="M5 8.2l2 2 4-4.2" fill="none" stroke="var(--color-brand)" stroke-width="1.5" />
      </svg>
      <span class="check-text">{{ item }}</span>
    </li>
  </ul>
</template>

<style scoped>
.checklist {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
}

.check-row {
  display: flex;
  gap: 14px;
  padding-top: 2px;
  font-size: var(--text-sm);
  line-height: 18px;
  color: var(--color-text-primary);
}

/* The design dims the list where it reports what research turned up rather
   than what the team committed to. */
.checklist--dim .check-row {
  color: var(--color-text-secondary);
}

.tick {
  flex: none;
  margin-top: 1px;
}
</style>
