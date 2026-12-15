<!-- projects/misebox/misebox-app/app/pages/docs/components/kitchen/item.vue -->
<template>
  <UPage>
    <UPageHeader
      title="KitchenItem"
      description="A Kitchen-owned Record. Its category determines its default Menu."
    >
      <template #links>
        <UButton to="/docs/components/kitchen" label="Kitchen" color="neutral" variant="outline" />
        <UButton to="/docs/components/menu/item" label="MenuItem placements" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <ItemDetail :item="tortillaStudy.item">
        <p>No selling price</p>
        <h3>Ingredients</h3>
        <p>{{ tortillaStudy.ingredients }}</p>
        <UAlert color="warning" variant="subtle" title="Allergens" :description="tortillaStudy.allergens" />
      </ItemDetail>

      <DocsSection title="Model">
        <p>New Items require a name and category. Existing Items without a category remain editable.</p>
        <DocsCode :code="model" />
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

import model from 'fireux-kitchens/entities/Kitchen/records/Item/shared/item.model?raw'
import { tortillaStudy } from '../../../../dev/itemStudy'

useHead({ title: 'KitchenItem · Misebox Components' })
</script>
