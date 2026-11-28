<script setup>
import ProjectCard from './ProjectCard.vue'

defineProps({
  projects: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section id="work" class="project-grid">
    <ProjectCard
      v-for="project in projects"
      :key="project.title"
      :project="project"
    />
  </section>
</template>

<style scoped>
.project-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-7) var(--space-5);
  margin-top: var(--space-7);
  /* Work in the header lands here, with a little air above the first row. */
  scroll-margin-top: var(--space-5);
}

@media (max-width: 768px) {
  .project-grid {
    grid-template-columns: 1fr;
    gap: var(--space-6);
    margin-top: var(--space-6);
  }
}
</style>
