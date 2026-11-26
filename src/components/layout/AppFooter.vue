<script setup>
import { useLocalTime } from '@/composables/useLocalTime'
import {
  BOOK_A_CALL_URL,
  DRIBBBLE_URL,
  EMAIL_URL,
  LINKEDIN_URL,
  RESUME_URL,
} from '@/data/links.js'

const { time } = useLocalTime()
</script>

<template>
  <footer class="app-footer">
    <div class="footer-inner">
      <span class="clock">
        <span class="dot" aria-hidden="true"></span>
        {{ time }} in Central Europe
      </span>
      <nav class="socials">
        <a :href="LINKEDIN_URL" target="_blank" rel="noopener">LinkedIn</a>
        <a :href="EMAIL_URL">Email</a>
        <a :href="RESUME_URL" target="_blank" rel="noopener">Resume</a>
        <a :href="DRIBBBLE_URL" target="_blank" rel="noopener">Dribbble</a>
        <a :href="BOOK_A_CALL_URL" target="_blank" rel="noopener">Book a call</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  margin-top: var(--space-8);
}

.footer-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-4);
  padding: var(--space-5) var(--container-pad) var(--space-6);
  font-size: var(--text-sm);
}

.clock {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-muted);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  flex: none;
}

.socials {
  display: flex;
  flex-direction: row;
  gap: var(--space-5);
}

.socials a {
  color: var(--color-text-muted);
  transition: color 0.15s ease;
}

.socials a:hover {
  color: var(--color-ink);
}

@media (max-width: 640px) {
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .socials {
    flex-wrap: wrap;
    gap: var(--space-3) var(--space-4);
  }
}
</style>
