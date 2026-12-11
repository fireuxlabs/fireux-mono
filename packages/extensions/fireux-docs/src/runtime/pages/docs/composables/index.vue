<template>
  <UPage>
    <UPageHeader
      headline="FireUX Library"
      title="Composables"
      description="Framework references for data fetching and auto-imports."
    />

    <UPageBody>
      <p>
        For standard request handling, see
        <ULink to="https://nuxt.com/docs/4.x/getting-started/data-fetching"
          >Nuxt data fetching</ULink
        >. For how composables become available in a page, see
        <ULink to="https://nuxt.com/docs/4.x/guide/concepts/auto-imports"
          >Nuxt auto-imports</ULink
        >.
      </p>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs', title: 'Composables' })
useSeoMeta({
  title: 'Composables · FireUX Docs',
  description: 'Reference for FireUX runtime composables.',
})
</script>
