<template>
  <UPage>
    <UPageHeader title="Supplier browsing is unavailable" />
    <UPageBody>
      <UButton to="/suppliers/create" label="Create Supplier Workspace" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default', name: 'SuppliersIndexPage' })
</script>
