<!-- projects/misebox/misebox-app/app/layouts/docs.vue -->
<template>
  <LayoutsDocs :navigation="navigation">
    <slot />
  </LayoutsDocs>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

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
