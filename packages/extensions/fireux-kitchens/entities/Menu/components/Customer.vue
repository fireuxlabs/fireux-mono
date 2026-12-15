<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Customer.vue -->
<template>
  <UContainer>
    <UPageHeader
      :headline="menu.kitchen"
      :title="menu.name"
      :description="menu.description || undefined"
    />
    <p v-if="!menu.items.length">There are no Items on this Menu right now.</p>
    <UPageList v-else divide>
      <template v-for="(item, index) in menu.items" :key="index">
        <USeparator v-if="item.heading"><h2><strong>{{ item.heading }}</strong></h2></USeparator>
        <UPageCard
          variant="ghost"
          :title="item.name"
          :description="item.description || undefined"
        >
          <template v-if="item.price !== undefined" #footer>
            <strong>{{ formatPrice(item.price, menu.currency) }}</strong>
          </template>
        </UPageCard>
      </template>
    </UPageList>
  </UContainer>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'

defineProps<{
  menu: {
    kitchen: string
    name: string
    description: string
    currency?: string
    items: { heading?: string; name: string; description: string; price?: number }[]
  }
}>()
</script>
