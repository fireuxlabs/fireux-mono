<!-- projects/misebox/misebox-app/app/pages/docs/components/kitchen/item.vue -->
<template>
  <UPage>
    <UPageHeader
      title="KitchenItem"
      description="A Kitchen-owned Record that can appear on multiple Menus."
    >
      <template #links>
        <UButton to="/docs/components/kitchen" label="Kitchen" color="neutral" variant="outline" />
        <UButton to="/docs/components/menu/item" label="MenuItems" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <ItemDetail :item="tortillaStudy.item">
        <p>No selling price</p>
        <h3>Ingredients</h3>
        <p>{{ tortillaStudy.ingredients }}</p>
        <UAlert color="warning" variant="subtle" title="Allergens" :description="tortillaStudy.allergens" />
      </ItemDetail>

      <DocsSection title="Example record">
        <p>New Items require a name and category. Existing Items without a category remain editable.</p>
        <DocsCode :code="JSON.stringify(tortillaStudy.item, null, 2)" />
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

import { tortillaStudy } from '../../../../dev/itemStudy'

useHead({ title: 'KitchenItem · Misebox Components' })
</script>
