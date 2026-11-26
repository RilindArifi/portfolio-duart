<script setup>
import PhotoGrid from '@/components/about/PhotoGrid.vue'
import TimelineList from '@/components/home/TimelineList.vue'
import { aboutHeadline, aboutParagraph, aboutInterests } from '@/data/about.js'
import { photoSections } from '@/data/photos.js'
import { experience } from '@/data/experience.js'
</script>

<template>
  <section class="about-intro">
    <div class="intro-text">
      <h1 class="headline t-serif">{{ aboutHeadline }}</h1>
      <p class="paragraph">{{ aboutParagraph }}</p>
      <ul class="interests">
        <li v-for="interest in aboutInterests" :key="interest">{{ interest }}</li>
      </ul>
    </div>
    <div class="intro-photo">
      <img class="photo-default" src="/images/about-photo.webp" alt="Duart Kasapolli" />
      <img class="photo-hover" src="/images/about-photo-hover.webp" alt="Duart Kasapolli" />
    </div>
  </section>

  <section class="about-experience">
    <span class="label t-label">Experience</span>
    <TimelineList :experience="experience" />
  </section>

  <PhotoGrid
    v-for="section in photoSections"
    :key="section.label"
    :label="section.label"
    :images="section.images"
  />
</template>

<style scoped>
.about-intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--space-6);
  align-items: start;
  padding-top: var(--space-8);
}

.intro-text {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.headline {
  font-size: var(--text-display);
  line-height: 1.16;
  max-width: 13em;
}

.paragraph {
  max-width: var(--measure-prose);
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
}

.interests {
  max-width: var(--measure-prose);
  padding-left: 1.1em;
  font-size: var(--text-body);
  color: var(--color-text-secondary);
}

.interests li {
  list-style: disc;
  line-height: var(--leading-relaxed);
}

.intro-photo {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.intro-photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
}

.intro-photo .photo-hover {
  opacity: 0;
}

.intro-photo:hover .photo-hover {
  opacity: 1;
}

/* Same rhythm as the photo sections below it. */
.about-experience {
  margin-top: var(--space-7);
}

.about-experience .label {
  display: block;
  margin-bottom: var(--space-4);
}

@media (max-width: 900px) {
  .about-intro {
    grid-template-columns: 1fr;
    padding-top: var(--space-5);
  }

  .intro-photo {
    order: -1;
  }

  .headline {
    max-width: none;
  }
}
</style>
