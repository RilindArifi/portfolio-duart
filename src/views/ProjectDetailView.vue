<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProjectPasswordModal from '@/components/access/ProjectPasswordModal.vue'
import CaseSection from '@/components/case/CaseSection.vue'
import NextCaseStudy from '@/components/case/NextCaseStudy.vue'
import MediaPlaceholder from '@/components/ui/MediaPlaceholder.vue'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import { useProjectAccess } from '@/composables/useProjectAccess'
import { getCaseStudy } from '@/data/caseStudies/index.js'

const route = useRoute()
const router = useRouter()
const { hasAccess } = useProjectAccess()

const study = computed(() => getCaseStudy(route.params.slug))

// A shared link is not a key: the slug has to be unlocked here too, or the page
// shows nothing but the prompt.
const locked = computed(() => Boolean(study.value) && !hasAccess(route.params.slug))
const nextStudy = computed(() => (study.value?.next ? getCaseStudy(study.value.next) : null))

// As plain anchors the contents jump; let the page glide instead. Setting the
// hash hands the scroll to the router, which already lands on the section's own
// scroll-margin — except when that hash is already set, and then there is no
// navigation to react to.
function goToSection(event, id) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if (route.hash === `#${id}`) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    return
  }
  router.replace({ hash: `#${id}` })
}

const activeSection = ref(null)
let observer
const visibleIds = new Set()

function observeSections() {
  observer?.disconnect()
  visibleIds.clear()
  activeSection.value = study.value?.sections[0]?.id ?? null
  if (!study.value) return

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleIds.add(entry.target.id)
        else visibleIds.delete(entry.target.id)
      })

      // Several sections can sit in the band at once; the one highest in the
      // document is the one being read.
      const topmost = study.value?.sections.find((section) => visibleIds.has(section.id))
      if (topmost) activeSection.value = topmost.id
    },
    { rootMargin: '-96px 0px -70% 0px', threshold: 0 },
  )
  document.querySelectorAll('.case-section').forEach((el) => observer.observe(el))
}

onMounted(() => nextTick(observeSections))
watch(() => route.params.slug, () => nextTick(observeSections))
// The sections only exist once the study is unlocked.
watch(locked, (value) => {
  if (!value) nextTick(observeSections)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <article v-if="study && !locked" class="case-study">
    <div class="layout">
      <aside class="toc">
        <nav>
          <a
            v-for="section in study.sections"
            :key="section.id"
            :href="`#${section.id}`"
            :class="{ active: activeSection === section.id }"
            @click="goToSection($event, section.id)"
          >
            {{ section.label }}
          </a>
        </nav>
      </aside>

      <div class="content">
        <p class="breadcrumb">
          <RouterLink to="/" class="crumb-link"><span aria-hidden="true">←</span> Work</RouterLink>
          <span class="crumb-sep">/</span>
          <span class="crumb-current">{{ study.title }}</span>
        </p>

        <!-- `src` means the real cover has landed; the placeholder stands in
             for the studies still waiting on one. -->
        <img
          v-if="study.hero?.src"
          class="hero hero-image"
          :src="study.hero.src"
          :alt="study.hero.alt || study.title"
        />
        <MediaPlaceholder
          v-else
          class="hero"
          :kind="study.hero?.kind || 'plain'"
          :tone="study.hero?.tone || 'grey'"
          :label="study.hero?.label"
          :title="study.hero?.title"
          ratio="16 / 9"
        />

        <div class="column">
          <h1 class="headline t-serif">{{ study.headline }}</h1>

          <dl class="meta">
            <div v-for="item in study.meta" :key="item.label" class="meta-col">
              <SectionLabel as="dt">{{ item.label }}</SectionLabel>
              <dd class="meta-value">{{ item.value }}</dd>
            </div>
          </dl>

          <p v-if="study.intro" class="intro">{{ study.intro }}</p>

          <CaseSection v-for="section in study.sections" :key="section.id" :section="section" />
        </div>

        <!-- The panel runs to the outer edge with the cover, not with the
             reading column. -->
        <NextCaseStudy v-if="nextStudy" :study="nextStudy" />
      </div>
    </div>
  </article>

  <div v-else-if="study" class="locked">
    <p class="breadcrumb">
      <RouterLink to="/" class="crumb-link"><span aria-hidden="true">←</span> Work</RouterLink>
      <span class="crumb-sep">/</span>
      <span class="crumb-current">{{ study.title }}</span>
    </p>
    <p class="locked-note">This case study is private. Enter the code to read it.</p>

    <ProjectPasswordModal
      :slug="String(route.params.slug)"
      :title="study.title"
      @close="router.push('/')"
    />
  </div>

  <div v-else class="not-found">
    <p>Case study not found.</p>
    <RouterLink to="/" class="crumb-link">← Back to work</RouterLink>
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: minmax(150px, 190px) minmax(0, var(--measure-bleed));
  gap: var(--space-6);
  justify-content: center;
  /* The design opens the case study well below the header. */
  padding-top: 150px;
}

.toc {
  position: sticky;
  top: var(--space-5);
  align-self: start;
  padding-top: calc(var(--space-7) + var(--space-2));
}

.toc nav {
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: var(--text-sm);
  line-height: 1.2;
}

.toc a {
  color: var(--color-text-muted);
  transition: color 0.15s ease;
}

.toc a:hover {
  color: var(--color-text-primary);
}

.toc a.active {
  color: var(--color-ink);
}

.content {
  min-width: 0;
}

/* The design runs the crumb and the cover to the outer edge and insets what is
   read, so the column sits inside the wider track rather than being the track.
   Below the bleed width the two simply meet and nothing hangs out. */
.column {
  max-width: var(--measure-case);
  margin-inline: auto;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  margin-bottom: var(--space-5);
}

.crumb-link {
  color: var(--color-text-muted);
  transition: color 0.15s ease;
}

.crumb-link:hover {
  color: var(--color-ink);
}

.crumb-current {
  color: var(--color-text-primary);
}

/* The export carries its own proportions, so no aspect-ratio box here. */
.hero-image {
  display: block;
  width: 100%;
  height: auto;
}

.headline {
  font-size: var(--text-h1);
  margin-top: var(--space-5);
  max-width: 18em;
}

.intro {
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: var(--measure-prose);
  margin-bottom: var(--space-5);
}

/* 32px from the headline, then 40px down to the first section. */
.meta {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-3);
  margin: 32px 0 var(--space-5);
}

.meta-col {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.meta-value {
  margin: 0;
  font-size: var(--text-body);
  line-height: var(--leading-normal);
  color: var(--color-text-secondary);
}

.locked {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
  max-width: var(--measure-case);
  margin: 0 auto;
  padding: var(--space-7) 0;
}

.locked-note {
  font-size: var(--text-body);
  color: var(--color-text-secondary);
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-8) 0;
  color: var(--color-text-secondary);
}

@media (max-width: 900px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-5);
    padding-top: var(--space-5);
  }

  .toc {
    display: none;
  }
}

@media (max-width: 640px) {
  .meta {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }
}
</style>
