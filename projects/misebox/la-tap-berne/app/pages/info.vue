<!-- projects/misebox/la-tap-berne/app/pages/info.vue -->
<template>
  <LaTapBernePage>
    <LaTapBerneHero :title="pageTitle" :subtitle="pageSubtitle">
      <LaTapBerneCopy>
        <p>{{ laTapBerneContent.brand.address }}</p>
        <UButton to="/location" label="Find us" />
      </LaTapBerneCopy>

      <LaTapBerneMiseboxLink />
    </LaTapBerneHero>
  </LaTapBernePage>
</template>

<script setup lang="ts">
import { laTapBerneContent } from '../content/site'

// Tenant content page spine: docs/concepts/family-tenant-global.md
const page = laTapBerneContent.pages.info
const pageTitle = page.title
const pageSubtitle = laTapBerneContent.brand.name

definePageMeta({
  layout: 'landing',
})

useSeoMeta({
  title: page.seoTitle,
  description: laTapBerneContent.brand.address,
})
</script>
