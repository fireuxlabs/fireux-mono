<!-- packages/extensions/fireux-docs/app/components/Docs/Reading.vue -->
<template>
  <UContainer>
    <details class="docs-mobile-navigation">
      <summary>Documentation navigation</summary>
      <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Documentation" />
    </details>
    <UPage>
      <template #left>
        <UNavigationMenu class="docs-desktop-navigation" :items="navigation" orientation="vertical" aria-label="Documentation" />
      </template>
      <main>
        <slot />
      </main>
    </UPage>
  </UContainer>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{ navigation: NavigationMenuItem[] }>()
</script>

<style scoped>
.docs-mobile-navigation {
  padding-block: calc(var(--spacing) * 3);
}

.docs-mobile-navigation summary {
  cursor: pointer;
}

@media (width < 64rem) {
  :deep(.docs-desktop-navigation) {
    display: none;
  }
}

@media (min-width: 64rem) {
  .docs-mobile-navigation {
    display: none;
  }
}
</style>
