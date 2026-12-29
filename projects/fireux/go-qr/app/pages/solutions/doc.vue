<!-- projects/fireux/go-qr/app/pages/solutions/doc.vue -->
<template>
  <UPage>
    <UPageHeader title="Document QR codes" description="Document hosting and uploads are unavailable in this preview." />
    <UPageBody>
      <UPageCard to="/solutions/url" title="Already published?" description="Use the document’s existing public URL." />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
</script>
