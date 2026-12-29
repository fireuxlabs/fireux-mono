<!-- projects/fireux/go-qr/app/pages/pricing.vue -->
<template>
  <UPage>
    <UPageHeader title="Pricing" description="The local generators do not require a purchase. Hosted documents and paid upgrades are unavailable in this preview." />
    <UPageBody>
      <div><UButton to="/solutions">Choose a format</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
useSeoMeta({ title: 'Pricing · Go QR' })
</script>
