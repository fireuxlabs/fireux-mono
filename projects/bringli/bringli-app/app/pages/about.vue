<!-- projects/bringli/bringli-app/app/pages/about.vue -->
<template>
  <UPage>
    <UPageHeader :title="appMeta.seoAbout.title" :description="appMeta.seoAbout.description" />
    <UPageBody>
      <UPageGrid>
        <UPageCard v-for="operation in supplierCapabilities" :key="operation.id"
          :title="operation.title" :description="operation.description" :icon="operation.icon" />
      </UPageGrid>
      <div><UButton to="/learn-more">Read the guide</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { supplierCapabilities } from 'fireux-suppliers/entities/Supplier/shared/capabilities'
import { appMeta } from '../meta'

definePageMeta({
  layout: 'landing',
  nav: {
    key: 'about',
    label: 'About',
    icon: 'i-lucide-info',
    order: 25,
    position: 'bottom',
    desktop: true,
    mobile: true,
    menus: ['landing'],
  },
})

useSeoMeta({
  title: appMeta.seoAbout.title,
  description: appMeta.seoAbout.description,
})
</script>
