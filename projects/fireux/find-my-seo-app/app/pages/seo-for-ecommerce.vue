<!-- projects/fireux/find-my-seo-app/app/pages/seo-for-ecommerce.vue -->
<template>
  <UPage>
    <UPageHeader title="SEO for eCommerce" description="Compare how providers approach category pages, merchandising and technical fixes." />
    <UPageBody>
      <UPageCard title="Ask for a case study" description="How did you measure sales from a category page when prices and product availability changed?" />
      <div><UButton to="/get-started">Compare specialists</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })
useSeoMeta({ title: 'SEO for eCommerce | Find My SEO' })
</script>
