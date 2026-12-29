<!-- projects/fireux/go-qr/app/pages/index.vue -->
<template>
  <UPage>
    <UPageHeader title="What should your QR code open?" description="Create a code on this device. Download the image and test it before printing." />
    <UPageBody>
      <UPageGrid>
        <UPageCard to="/solutions/url" title="Website or email" description="Open a link or start an email." icon="i-lucide-link" />
        <UPageCard to="/solutions/text" title="Plain text" description="Read a short message without a network connection." icon="i-lucide-text" />
      </UPageGrid>
      <p>This preview does not upload documents, create short links or connect to other Apps.</p>
      <nav aria-label="About Go QR">
        <UButton v-for="(path, label) in links" :key="path" :to="path" variant="link">{{ label }}</UButton>
      </nav>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
useSeoMeta({ title: 'Go QR · Create a QR code' })
const links = { About: '/about', Pricing: '/pricing', Privacy: '/privacy', Terms: '/terms' }
</script>
