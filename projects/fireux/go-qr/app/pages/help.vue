<!-- projects/fireux/go-qr/app/pages/help.vue -->
<template>
  <UPage>
    <UPageHeader title="Test before printing" description="Check the destination, download the SVG, then scan a printed sample with another device. Keep the clear margin around the code." />
    <UPageBody>
      <div><UButton to="/solutions">Choose a format</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
useSeoMeta({ title: 'Test before printing · Go QR' })
</script>
