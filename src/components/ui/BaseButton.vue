<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  variant: { type: String, default: 'solid' }, // solid | outline | ghost | icon-circle
  size: { type: String, default: 'md' }, // sm | md
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  type: { type: String, default: 'button' },
  external: { type: Boolean, default: false },
})

const tag = computed(() => {
  if (props.to) return RouterLink
  if (props.href) return 'a'
  return 'button'
})

const attrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) {
    return props.external
      ? { href: props.href, target: '_blank', rel: 'noopener' }
      : { href: props.href }
  }
  return { type: props.type }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`]"
  >
    <slot />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-family: var(--font-sans);
  font-weight: var(--weight-medium);
  line-height: 1;
  white-space: nowrap;
  border-radius: var(--radius-sm);
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    opacity 0.15s ease;
}

.btn--sm {
  padding: 10px 18px;
  font-size: var(--text-sm);
}

.btn--md {
  padding: 13px 24px;
  font-size: var(--text-body);
}

.btn--solid {
  background: var(--color-dark);
  color: #fff;
}

.btn--solid:hover {
  background: #000;
}

.btn--outline {
  background: transparent;
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-strong);
}

.btn--outline:hover {
  border-color: var(--color-ink);
  color: var(--color-ink);
}

.btn--ghost {
  background: transparent;
  color: var(--color-text-secondary);
  padding-inline: 0;
}

.btn--ghost:hover {
  color: var(--color-ink);
}

.btn--icon-circle {
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: var(--radius-pill);
  background: var(--color-dark);
  color: #fff;
  flex: none;
}

.btn--icon-circle.btn--sm {
  width: 32px;
  height: 32px;
}

.btn:disabled {
  opacity: 0.4;
  cursor: default;
}
</style>
