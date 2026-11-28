<script setup>
import { useAskDuart } from '@/composables/useAskDuart'

const { isOpen, toggle } = useAskDuart()
</script>

<template>
  <button
    class="chat-toggle"
    :class="{ 'is-open': isOpen }"
    aria-label="Open AskDuart"
    @click="toggle"
  >
    <span class="chat-toggle-plus" aria-hidden="true">+</span>
    <span class="chat-toggle-label">Ask Duart</span>
  </button>
</template>

<style scoped>
.chat-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 16px;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-primary);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  line-height: 1;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;
}

.chat-toggle:hover {
  border-color: var(--color-ink);
  color: var(--color-ink);
}

.chat-toggle.is-open {
  background: var(--color-dark);
  border-color: var(--color-dark);
  color: #fff;
}

.chat-toggle-plus {
  font-size: var(--text-body);
  line-height: 1;
  opacity: 0.6;
}

@media (max-width: 640px) {
  .chat-toggle {
    position: fixed;
    right: var(--container-pad);
    bottom: var(--container-pad);
    z-index: 300;
    width: 48px;
    height: 48px;
    padding: 0;
    justify-content: center;
    border-radius: var(--radius-pill);
    background: var(--color-dark);
    border-color: var(--color-dark);
    color: #fff;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  }

  .chat-toggle-label {
    display: none;
  }

  .chat-toggle-plus {
    font-size: 1.5rem;
    opacity: 1;
  }

  .chat-toggle.is-open {
    opacity: 0;
    pointer-events: none;
  }
}
</style>
