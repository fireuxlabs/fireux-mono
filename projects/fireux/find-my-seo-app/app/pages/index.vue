<!-- projects/fireux/find-my-seo-app/app/pages/index.vue -->
<template>
  <UPage>
    <UPageHeader
      title="What does your project need from search?"
      :description="appMeta.seoHome.description"
    >
      <template #links>
        <UButton to="/get-started">Compare specialists</UButton>
      </template>
    </UPageHeader>
    <UPageBody>
      <UPageGrid>
        <UPageCard
          title="eCommerce SEO"
          description="Look at category pages, merchandising and sales from organic search."
          to="/seo-for-ecommerce"
          icon="i-lucide-shopping-bag"
        />
        <UPageCard
          title="SaaS SEO"
          description="Connect search intent with qualified trials and sales opportunities."
          to="/seo-for-saas"
          icon="i-lucide-chart-line"
        />
      </UPageGrid>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { appMeta } from '../meta'

definePageMeta({
  layout: 'landing',
  nav: {
    key: 'home',
    label: 'Home',
    icon: 'i-lucide-home',
    desktop: true,
    mobile: true,
    menus: ['landing'],
  },
})

useSeoMeta({
  title: appMeta.seoHome.title,
  description: appMeta.seoHome.description,
})
</script>
