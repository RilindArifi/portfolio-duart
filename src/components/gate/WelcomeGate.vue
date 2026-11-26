<script setup>
import { nextTick, onMounted, ref } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useSiteGate } from '@/composables/useSiteGate'
import { BOOK_A_CALL_URL } from '@/data/links.js'

const { unlock } = useSiteGate()

const code = ref('')
const remember = ref(false)
const error = ref('')
const inputEl = ref(null)

onMounted(() => nextTick(() => inputEl.value?.focus()))

function handleSubmit() {
  if (!code.value.trim()) return

  if (unlock(code.value.trim(), remember.value)) return

  error.value = "That code doesn't match. Check it and try again."
  code.value = ''
  inputEl.value?.focus()
}
</script>

<template>
  <Teleport to="body">
    <div class="gate">
      <div class="gate-inner">
        <span class="identity">
          <span class="name">Duart Kasapolli</span>
          <span class="role">Product Designer</span>
        </span>

        <div class="gate-copy">
          <h1 class="headline t-serif">A private portfolio. Enter your code to continue.</h1>
          <p class="lead">
            The case studies behind this link cover client work, so they are shared by invitation.
            If you were given a code, enter it below.
          </p>

          <form class="gate-form" @submit.prevent="handleSubmit">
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
        </div>

        <p class="fallback">
          Don't have a code?
          <a :href="BOOK_A_CALL_URL" target="_blank" rel="noopener">Book a call</a>
        </p>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.gate {
  position: fixed;
  inset: 0;
  z-index: 900;
  background: var(--color-bg);
  overflow-y: auto;
}

.gate-inner {
  max-width: var(--container-max);
  min-height: 100vh;
  margin: 0 auto;
  padding: var(--space-5) var(--container-pad);
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: var(--space-5);
}

.identity {
  display: flex;
  align-items: center;
  font-family: var(--font-mono);
  font-size: var(--text-label);
  text-transform: uppercase;
  letter-spacing: var(--tracking-label);
  line-height: 1;
}

.name {
  color: var(--color-ink);
}

.role {
  color: var(--color-text-muted);
}

.role::before {
  content: '·';
  margin: 0 var(--space-2);
  color: var(--color-text-muted);
}

.gate-copy {
  align-self: center;
  max-width: 640px;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.headline {
  font-size: var(--text-h1);
  line-height: 1.16;
}

.lead {
  font-size: var(--text-body);
  line-height: var(--leading-relaxed);
  color: var(--color-text-secondary);
  max-width: 48ch;
}

.gate-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.field {
  display: flex;
  align-items: stretch;
  gap: var(--space-2);
  max-width: 420px;
}

.field input {
  flex: 1;
  min-width: 0;
  padding: 10px var(--space-3);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  outline: none;
}

.field input::placeholder {
  color: var(--color-text-muted);
}

.field input:focus {
  border-color: var(--color-ink);
}

.remember {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  cursor: pointer;
}

.remember input {
  width: 14px;
  height: 14px;
  accent-color: var(--color-ink);
  cursor: pointer;
}

.error {
  min-height: 1.4em;
  font-size: var(--text-sm);
  color: var(--color-accent);
}

.fallback {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.fallback a {
  color: var(--color-text-primary);
  border-bottom: 1px solid var(--color-border-strong);
  transition: color 0.15s ease;
}

.fallback a:hover {
  color: var(--color-accent);
}

@media (max-width: 640px) {
  .field {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
