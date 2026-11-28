<script setup>
defineProps({ block: { type: Object, required: true } })
</script>

<template>
  <table class="case-table">
    <thead>
      <tr>
        <th v-for="header in block.headers" :key="header">{{ header }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, rowIndex) in block.rows" :key="rowIndex">
        <td v-for="(cell, cellIndex) in row" :key="cellIndex" :class="{ 'is-first': cellIndex === 0 }">
          {{ cell }}
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.case-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

th {
  padding: 0 var(--space-4) var(--space-3) 0;
  border-bottom: 1px solid var(--color-border);
  font-size: var(--text-sm);
  line-height: 17px;
  font-weight: var(--weight-regular);
  color: var(--color-text-secondary);
  vertical-align: bottom;
}

td {
  padding: var(--space-4) var(--space-4) var(--space-4) 0;
  border-bottom: 1px solid var(--color-border);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--color-text-muted);
  vertical-align: top;
  width: 33.33%;
}

td.is-first {
  color: var(--color-text-primary);
  font-weight: var(--weight-medium);
}

@media (max-width: 640px) {
  td {
    font-size: var(--text-xs);
  }
}
</style>
