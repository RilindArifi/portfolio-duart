<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ChatToggle from '@/components/chat/ChatToggle.vue'

const route = useRoute()
const isWorkActive = computed(
  () => route.name === 'home' || route.name === 'project-detail',
)

// Work points at the grid. Coming from another page the router scrolls to the
// hash on arrival; on the home page there may be no navigation to react to —
// none at all once the hash is already set — so the scroll happens here.
function goToWork() {
  if (route.name !== 'home') return
  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
}

const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}

watch(() => route.fullPath, closeMenu)
</script>

<template>
  <header class="app-header">
    <div class="header-inner">
      <RouterLink to="/" class="identity">
        <span class="identity-text">
          <span class="name">Duart Kasapolli</span>
          <span class="role">Product Designer</span>
        </span>
      </RouterLink>
      <nav class="header-nav">
        <RouterLink to="/about">About</RouterLink>
        <RouterLink
          to="/#work"
          :class="{ 'router-link-active': isWorkActive }"
          @click="goToWork"
        >
          Work
        </RouterLink>
        <a href="/Duart_CV.pdf" target="_blank" rel="noopener">Resume</a>
      </nav>
      <div class="header-actions">
        <ChatToggle />
        <button
          class="menu-toggle"
          :class="{ 'is-open': isMenuOpen }"
          aria-label="Toggle menu"
          :aria-expanded="isMenuOpen"
          @click="toggleMenu"
        >
          <span class="menu-toggle-bar"></span>
          <span class="menu-toggle-bar"></span>
          <span class="menu-toggle-bar"></span>
        </button>
      </div>
    </div>
    <div class="mobile-nav-wrap" :class="{ 'is-open': isMenuOpen }">
      <nav class="mobile-nav">
        <RouterLink to="/about">About</RouterLink>
        <RouterLink
          to="/#work"
          :class="{ 'router-link-active': isWorkActive }"
          @click="goToWork"
        >
          Work
        </RouterLink>
        <a href="/Duart_CV.pdf" target="_blank" rel="noopener">Resume</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: relative;
  background: var(--color-bg);
}

.header-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  min-height: 72px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: var(--space-3) var(--container-pad);
}

.identity {
  display: flex;
  align-items: center;
  justify-self: start;
  font-family: var(--font-mono);
  font-size: var(--text-label);
  text-transform: uppercase;
  letter-spacing: var(--tracking-label);
  line-height: 1;
}

.identity-text {
  display: flex;
  align-items: center;
}

.name {
  color: var(--color-ink);
}

.role {
  color: var(--color-text-muted);
  transition: color 0.25s ease;
}

.identity:hover .role {
  color: var(--color-text-secondary);
}

.role::before {
  content: '·';
  margin: 0 var(--space-2);
  color: var(--color-text-muted);
}

.header-nav {
  display: flex;
  align-items: center;
  justify-self: center;
  gap: var(--space-5);
  font-size: var(--text-sm);
  line-height: 1;
}

.header-nav a {
  color: var(--color-text-muted);
  transition: color 0.15s ease;
}

.header-nav a:hover {
  color: var(--color-text-primary);
}

.header-nav a.router-link-active {
  color: var(--color-ink);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  justify-self: end;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 32px;
  height: 32px;
}

.menu-toggle-bar {
  width: 20px;
  height: 2px;
  border-radius: 1px;
  background: var(--color-text-primary);
  transition:
    transform 0.3s ease,
    opacity 0.2s ease,
    background 0.15s ease;
}

.menu-toggle.is-open .menu-toggle-bar:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.menu-toggle.is-open .menu-toggle-bar:nth-child(2) {
  opacity: 0;
}

.menu-toggle.is-open .menu-toggle-bar:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.mobile-nav-wrap {
  display: none;
}

/* Tablet: let the identity size to its content instead of being squeezed by
   the symmetric 1fr auto 1fr columns. */
@media (min-width: 641px) and (max-width: 900px) {
  .header-inner {
    grid-template-columns: auto 1fr auto;
    gap: var(--space-3);
  }

  .header-nav {
    gap: var(--space-4);
  }
}

@media (max-width: 640px) {
  .header-inner {
    grid-template-columns: 1fr auto;
  }

  .identity-text {
    align-items: flex-start;
    flex-direction: column;
    gap: 4px;
  }

  .role::before {
    content: none;
  }

  .header-nav {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .mobile-nav-wrap {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: grid;
    grid-template-rows: 0fr;
    background: var(--color-bg);
    border-bottom: 1px solid var(--color-border);
    box-shadow: 0 12px 20px rgba(0, 0, 0, 0.06);
    z-index: 30;
    transition: grid-template-rows 0.3s ease;
  }

  .mobile-nav-wrap.is-open {
    grid-template-rows: 1fr;
  }

  .mobile-nav {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding: 0 var(--container-pad);
    font-size: var(--text-body);
  }

  .mobile-nav-wrap.is-open .mobile-nav {
    padding: var(--space-4) var(--container-pad) var(--space-5);
  }

  .mobile-nav a {
    color: var(--color-text-secondary);
    transition: color 0.15s ease;
  }

  .mobile-nav a:hover,
  .mobile-nav a.router-link-active {
    color: var(--color-ink);
  }
}
</style>
