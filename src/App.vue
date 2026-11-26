<script setup>
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import CustomCursor from '@/components/layout/CustomCursor.vue'
import AskDuartPanel from '@/components/chat/AskDuartPanel.vue'
import WelcomeGate from '@/components/gate/WelcomeGate.vue'
import { useAskDuart } from '@/composables/useAskDuart'
import { useSiteGate } from '@/composables/useSiteGate'

const { isOpen } = useAskDuart()
const { isUnlocked } = useSiteGate()
</script>

<template>
  <!-- Outside the shell: body { cursor: none } is global, so the gate needs a
       cursor too. -->
  <CustomCursor />

  <template v-if="isUnlocked">
    <div class="app-shell" :class="{ 'panel-open': isOpen }">
      <AppHeader />
      <main class="app-main">
        <RouterView />
      </main>
      <AppFooter />
    </div>
    <AskDuartPanel />
  </template>

  <WelcomeGate v-else />
</template>

<style scoped>
.app-shell {
  transition: margin-right 0.35s ease;
}

/* The case study page has a fixed reading column plus a sticky table of
   contents, so only push the shell when there is room left for both. */
@media (min-width: 1280px) {
  .app-shell.panel-open {
    margin-right: 400px;
  }
}

.app-main {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: var(--space-4) var(--container-pad) 0;
}

@media (max-width: 768px) {
  .app-main {
    padding: 0 var(--container-pad);
  }
}
</style>
