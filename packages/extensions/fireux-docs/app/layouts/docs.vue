<!-- packages/extensions/fireux-docs/app/layouts/docs.vue -->
<template>
  <div>
    <LayoutsDefaultHeader />
    <DocsReading :navigation="navigation">
      <slot />
    </DocsReading>
    <UFooter />
  </div>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const navigation = (useAppConfig().docsNavigation as NavigationMenuItem[] | undefined) ?? [
  { label: 'Home', to: '/', exact: true },
  { label: 'Documentation', to: '/docs', exact: true },
  { label: 'Components', to: '/docs/components', exact: true },
  { label: 'Item', to: '/docs/components/item' },
  { label: 'Layouts', to: '/docs/components/layouts' },
]
</script>
