<!-- projects/misebox/misebox-app/app/pages/docs/components/kitchen/item.vue -->
<template>
  <UPage>
    <UPageHeader
      title="KitchenItem"
      description="The canonical Kitchen-owned Record. It can exist before it appears on any Menu."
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
        <p>KitchenItem extends Core Item with Kitchen classifications and an optional currency code.</p>
        <DocsCode :code="model" />
      </DocsSection>

      <DocsSection title="Previously recorded price">
        <p>{{ formatPrice(previouslyRecordedPrice.amount, previouslyRecordedPrice.currency) }}</p>
        <p>Illustrative historical amount for review.</p>
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

import { formatPrice } from 'fireux-core/format-price'
import model from 'fireux-kitchens/entities/Kitchen/records/Item/shared/item.model?raw'
import { previouslyRecordedPrice, tortillaStudy } from '../../../../dev/itemStudy'

useHead({ title: 'KitchenItem · Misebox Components' })
</script>
