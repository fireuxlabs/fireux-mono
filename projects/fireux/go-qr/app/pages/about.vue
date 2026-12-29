<!-- projects/fireux/go-qr/app/pages/about.vue -->
<template>
  <UPage>
    <UPageHeader title="About Go QR" description="A QR code stores a destination or message in an image. Go QR generates the image locally." />
    <UPageBody>
      <div><UButton to="/solutions">Choose a format</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
useSeoMeta({ title: 'About Go QR · Go QR' })
</script>
