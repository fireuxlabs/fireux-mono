<!-- packages/extensions/fireux-businesses/src/runtime/pages/diagnostics/fireux-businesses.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Diagnostics · Businesses"
      description="Inspect the immutable Business role contract and its Place-backed projections."
    />

    <UPageBody class="pagebody">
      <BusinessCollectionManager />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'diagnostics',
  nav: {
    key: 'dev-ext-businesses',
    label: 'Businesses (Ext)',
    icon: 'i-lucide-building-2',
    desktop: true,
    group: 'ext',
    menus: ['diagnostics'],
  },
})
</script>
