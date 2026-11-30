<template>
  <UContainer>
    <UPage>
      <template #left>
        <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Documentation" />
      </template>
      <main>
        <slot />
      </main>
    </UPage>
  </UContainer>
</template>

<script setup lang="ts">
const navigation = [
  { label: 'Home', to: '/', exact: true },
  { label: 'Documentation', to: '/docs', exact: true },
  { label: 'Components', to: '/docs/components', exact: true },
  { label: 'Item', to: '/docs/components/item' },
]
</script>
