<template>
  <LayoutsDocs :navigation="navigation">
    <slot />
  </LayoutsDocs>
</template>

<script setup lang="ts">
const navigation = [
  { label: 'Home', to: '/', exact: true },
  { label: 'Documentation', to: '/docs', exact: true },
  { label: 'Components', to: '/docs/components', exact: true },
  { label: 'Item', to: '/docs/components/item' },
  { label: 'Layouts', to: '/docs/components/layouts' },
]
</script>
