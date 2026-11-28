<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { BOOK_A_CALL_URL } from '@/data/links.js'

const words = ['clarity', 'design']
const typedWord = ref('')
const showPeriod = ref(false)
let wordIndex = 0
let charIndex = 0
let isDeleting = false
let timeoutId

function tick() {
  const currentWord = words[wordIndex]

  if (!isDeleting) {
    charIndex++
    typedWord.value = currentWord.slice(0, charIndex)
    if (charIndex === currentWord.length) {
      isDeleting = true
      showPeriod.value = true
      timeoutId = setTimeout(tick, 1400)
      return
    }
  } else {
    showPeriod.value = false
    charIndex--
    typedWord.value = currentWord.slice(0, charIndex)
    if (charIndex === 0) {
      isDeleting = false
      wordIndex = (wordIndex + 1) % words.length
    }
  }

  timeoutId = setTimeout(tick, isDeleting ? 60 : 90)
}

onMounted(() => {
  timeoutId = setTimeout(tick, 600)
})

onUnmounted(() => clearTimeout(timeoutId))
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <h1 class="headline t-serif">
        I'm Duart, a product designer who turns complexity into
        <span class="typewriter"
          >{{ typedWord }}<span v-show="showPeriod">.</span><span class="cursor"></span
        ></span>
      </h1>
      <BaseButton variant="solid" size="sm" :href="BOOK_A_CALL_URL" external>
        Book a call
      </BaseButton>
    </div>
    <div class="hero-visual">
      <img src="/images/hero-workspace.webp" alt="Duart at his desk, working on a laptop" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: var(--space-6);
  align-items: start;
  padding-top: var(--space-8);
}

.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-5);
}

.headline {
  font-size: var(--text-display);
  line-height: 1.16;
  max-width: 13em;
}

.typewriter {
  color: var(--color-accent);
}

.cursor {
  display: inline-block;
  width: 2px;
  height: 0.8em;
  margin-left: 3px;
  vertical-align: -0.06em;
  background: var(--color-accent);
  animation: blink 0.8s step-end infinite;
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

.hero-visual {
  display: flex;
  justify-content: center;
  /* Pulled back up through the hero's top padding so the illustration starts
     at the top of the content, the way the design has it. */
  margin-top: calc(var(--space-8) * -1);
  /* The page background lives on <body>, which paints to the canvas, and a
     canvas background is not part of the backdrop mix-blend-mode sees. The
     image needs a painted ancestor to multiply against. */
  background: var(--color-bg);
}

/* The render comes on a white card; multiply drops that white into the cream
   page instead of leaving a visible rectangle. */
.hero-visual img {
  width: 100%;
  max-width: 440px;
  height: auto;
  mix-blend-mode: multiply;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    gap: var(--space-6);
    padding-top: var(--space-5);
  }

  .headline {
    max-width: none;
  }

  .hero-visual {
    margin-top: 0;
  }

  .hero-visual img {
    max-width: 320px;
  }
}
</style>
