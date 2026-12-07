<!-- packages/extensions/fireux-docs/library/app/pages/docs.vue -->
<template>
  <NuxtPage v-if="route.meta.layout === false" />
  <DocsReading v-else :navigation="navigation">
    <NuxtPage />
  </DocsReading>
</template>

<script setup lang="ts">
const route = useRoute()
const navigation = [
  { label: 'Home', to: '/', exact: true },
  { label: 'Documentation', to: '/docs', exact: true },
  { label: 'Components', to: '/docs/components', exact: true },
  { label: 'Item', to: '/docs/components/item' },
  { label: 'Layouts', to: '/docs/components/layouts' },
]
</script>
