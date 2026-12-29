<!-- projects/fireux/go-qr/app/pages/get-started.vue -->
<template>
  <UPage>
    <UPageHeader title="Get started" description="Choose a website, email address or short text. Do not include confidential information. Anyone who scans the code can read it." />
    <UPageBody>
      <div><UButton to="/solutions">Choose a format</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
useSeoMeta({ title: 'Get started · Go QR' })
</script>
