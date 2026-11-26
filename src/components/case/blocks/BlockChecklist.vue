<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <ul class="checklist">
    <li v-for="item in block.items" :key="item" class="check-row">
      <span class="tick" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3">
          <path d="m5 13 5 5L20 7" />
        </svg>
      </span>
      <span class="check-text">{{ item }}</span>
    </li>
  </ul>
</template>

<style scoped>
.checklist {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.check-row {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-secondary);
}

.tick {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  margin-top: 3px;
  border-radius: 3px;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  flex: none;
}
</style>
