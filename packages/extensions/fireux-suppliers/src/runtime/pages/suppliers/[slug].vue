<template>
  <UPage>
    <UPageHeader title="Supplier details are unavailable" />
    <UPageBody>
      <UButton to="/suppliers" label="Back to Suppliers" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
  title: 'Supplier',
})

useSeoMeta({ robots: 'noindex' })
</script>
