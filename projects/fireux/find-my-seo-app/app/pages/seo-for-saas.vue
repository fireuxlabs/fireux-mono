<!-- projects/fireux/find-my-seo-app/app/pages/seo-for-saas.vue -->
<template>
  <UPage>
    <UPageHeader title="SEO for SaaS" description="Look for evidence that search visits led to qualified trials, demos or sales." />
    <UPageBody>
      <UPageCard title="Ask for a case study" description="How did you connect a search landing page to qualified leads in a long sales cycle?" />
      <div><UButton to="/get-started">Compare specialists</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
useSeoMeta({ title: 'SEO for SaaS | Find My SEO' })
</script>
