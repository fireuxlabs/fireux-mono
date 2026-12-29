<!-- projects/fireux/go-qr/app/pages/solutions/index.vue -->
<template>
  <UPage>
    <UPageHeader title="QR solutions" description="Available on this device" />
    <UPageBody>
      <UPageGrid>
        <UPageCard title="URL" to="/solutions/url" description="Create a code for a public link." />
        <UPageCard title="Text" to="/solutions/text" description="Encode a short message." />
      </UPageGrid>
      <h2>Other formats</h2>
      <p>These formats are unavailable in this preview.</p>
      <UPageGrid>
        <UPageCard v-for="entry in otherFormats" :key="entry.slug" :icon="entry.icon"
          :title="entry.title" :to="entry.cta.to" />
      </UPageGrid>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { goQrLanguage } from '../../meta'

definePageMeta({ layout: 'landing' })
const otherFormats = goQrLanguage.solutions.filter(entry => entry.slug !== 'url')
useSeoMeta({ title: 'QR solutions · Go QR' })
</script>
