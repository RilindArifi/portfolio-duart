<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import SectionLabel from '@/components/ui/SectionLabel.vue'
import { useProjectAccess } from '@/composables/useProjectAccess'
import { BOOK_A_CALL_URL } from '@/data/links.js'

const props = defineProps({
  slug: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['unlocked', 'close'])

const { unlock } = useProjectAccess()

const code = ref('')
const remember = ref(false)
const error = ref('')
const inputEl = ref(null)

function handleSubmit() {
  const value = code.value.trim()
  if (!value) return

  if (unlock(props.slug, value, remember.value)) {
    emit('unlocked')
    return
  }

  error.value = "That code doesn't match. Check it and try again."
  code.value = ''
  inputEl.value?.focus()
}

function handleKeydown(event) {
  if (event.key === 'Escape') emit('close')
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
  document.body.style.overflow = 'hidden'
  nextTick(() => inputEl.value?.focus())
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div class="backdrop" @click.self="emit('close')">
      <div class="panel" role="dialog" aria-modal="true" :aria-label="`${title} is private`">
        <button class="close" type="button" aria-label="Close" @click="emit('close')">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path
              d="M3 3l10 10M13 3L3 13"
              stroke="currentColor"
              stroke-width="1.5"
              fill="none"
              stroke-linecap="round"
            />
          </svg>
        </button>

        <SectionLabel>Private case study</SectionLabel>
        <h2 class="headline t-serif">{{ title }} is shared by invitation.</h2>
        <p class="lead">
          This one covers client work, so it sits behind a code. If you were given one, enter it
          below.
        </p>

        <form @submit.prevent="handleSubmit">
          <div class="field">
            <input
              ref="inputEl"
              v-model="code"
              type="password"
              autocomplete="current-password"
              placeholder="Access code"
              aria-label="Access code"
              @input="error = ''"
            />
            <BaseButton variant="solid" size="sm" type="submit">Enter</BaseButton>
          </div>

          <label class="remember">
            <input v-model="remember" type="checkbox" />
            <span>Remember me on this device</span>
          </label>

          <p class="error" aria-live="polite">{{ error }}</p>
        </form>

        <p class="fallback">
          Don't have a code?
          <a :href="BOOK_A_CALL_URL" target="_blank" rel="noopener">Book a call</a>
        </p>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 950;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--container-pad);
  background: rgba(50, 64, 79, 0.42);
  overflow-y: auto;
}

.panel {
  position: relative;
  width: 100%;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-5);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.close {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  display: inline-flex;
  padding: var(--space-2);
  color: var(--color-text-muted);
  transition: color 0.15s ease;
}

.close:hover {
  color: var(--color-ink);
}

.headline {
  font-size: var(--text-h3);
  max-width: 16em;
}

.lead {
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
}

form {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.field {
  display: flex;
  gap: var(--space-2);
}

.field input {
  flex: 1;
  min-width: 0;
  padding: 10px var(--space-3);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
}

.field input:focus {
  outline: none;
  border-color: var(--color-ink);
}

.remember {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.remember input {
  accent-color: var(--color-ink);
  cursor: pointer;
}

.error {
  min-height: 1.4em;
  font-size: var(--text-sm);
  color: var(--color-danger);
}

.fallback {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.fallback a {
  color: var(--color-text-primary);
  border-bottom: 1px solid var(--color-border-strong);
}

@media (max-width: 480px) {
  .field {
    flex-direction: column;
  }
}
</style>
