<!-- projects/misebox/misebox-app/app/pages/docs/components/menu/index.vue -->
<template>
  <UPage>
    <UPageHeader title="Menu" description="A Menu organises its offerings into sections. Each MenuItem can appear in several sections.">
      <template #links>
        <UButton to="/docs/components/menu/item" label="MenuItem" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <UPageGrid>
        <UPageCard v-for="menu in menuPriceStudy" :key="menu.id" :title="menu.name" :description="menu.description" />
      </UPageGrid>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

import { menuPriceStudy } from '../../../../dev/itemStudy'

useHead({ title: 'Menu · Misebox Components' })
</script>
