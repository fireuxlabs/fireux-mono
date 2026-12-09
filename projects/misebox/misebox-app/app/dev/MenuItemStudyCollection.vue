<!-- projects/misebox/misebox-app/app/dev/MenuItemStudyCollection.vue -->
<template>
  <UPageCard as="section" :aria-label="menu.name" :title="menu.name">
    <ul>
      <li v-for="entry in menu.items" :key="entry.item_id">
        <h3>{{ entry.name }}</h3>
        <p v-if="entry.price !== undefined">{{ formatPrice(entry.price, currency) }}</p>
        <UButton
          label="View details"
          :aria-label="'View details for ' + entry.name + ' on the ' + menu.name"
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-arrow-up-right"
          @click="emit('select', entry)"
        />
      </li>
    </ul>
  </UPageCard>
</template>

<script setup lang="ts">
import { formatPrice } from 'fireux-core/format-price'
import type { Menu, MenuItem } from 'fireux-kitchens/entities/Menu/shared/menu.model'

defineProps<{ menu: Menu; currency: string }>()
const emit = defineEmits<{ select: [entry: MenuItem] }>()
</script>
