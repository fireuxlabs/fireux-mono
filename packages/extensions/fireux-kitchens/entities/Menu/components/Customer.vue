<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Customer.vue -->
<template>
  <UContainer>
    <UPageHeader
      :headline="menu.kitchen"
      :title="menu.name"
      :description="menu.description || undefined"
    />
    <UPageList divide>
      <UPageCard
        v-for="(item, index) in menu.items"
        :key="index"
        variant="ghost"
        :title="item.name"
        :description="item.description || undefined"
      >
        <template v-if="item.price !== undefined" #footer>
          <strong>{{ formatPrice(item.price, menu.currency) }}</strong>
        </template>
      </UPageCard>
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
    items: { name: string; description: string; price?: number }[]
  }
}>()
</script>
