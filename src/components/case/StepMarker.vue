<script setup></script>

<template>
  <span class="marker" aria-hidden="true">
    <span class="marker-dot"></span>
    <span class="marker-line"></span>
  </span>
</template>

<style scoped>
/* The design hangs the dot on the rule itself rather than under it: one row,
   dot first, the hairline running out of it towards the next column. The step
   rows and the journey share this marker, so it lives in one place. */
.marker {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 13px;
}

.marker-dot {
  width: 9px;
  height: 9px;
  flex: none;
  border-radius: var(--radius-pill);
  background: var(--color-flamingo);
}

.marker-line {
  height: 1px;
  flex: 1;
  background: var(--color-hairline);
}
</style>
