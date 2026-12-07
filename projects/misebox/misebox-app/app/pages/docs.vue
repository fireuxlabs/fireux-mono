<!-- projects/misebox/misebox-app/app/pages/docs.vue -->
<template>
  <NuxtPage v-if="route.meta.layout === false" />
  <DocsReading v-else :navigation="navigation">
    <NuxtPage />
  </DocsReading>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()
const navigation: NavigationMenuItem[] = [
  { label: 'Home', to: '/', exact: true },
  { label: 'Documentation', to: '/docs', exact: true },
  { label: 'Components', to: '/docs/components', exact: true },
  { label: 'Item', to: '/docs/components/item' },
  { label: 'Misebox Item', to: '/docs/components/misebox-item' },
  {
    label: 'Kitchen',
    to: '/docs/components/kitchen',
    defaultOpen: true,
    children: [{ label: 'KitchenItem', to: '/docs/components/kitchen/item' }],
  },
  {
    label: 'Menu',
    to: '/docs/components/menu',
    defaultOpen: true,
    children: [{ label: 'MenuItem', to: '/docs/components/menu/item' }],
  },
  { label: 'Layouts', to: '/docs/components/layouts' },
]
</script>
