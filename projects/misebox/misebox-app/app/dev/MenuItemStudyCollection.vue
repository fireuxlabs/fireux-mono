<!-- projects/misebox/misebox-app/app/dev/MenuItemStudyCollection.vue -->
<template>
  <UPageGrid aria-label="Menu items">
    <UPageCard
      v-for="entry in items"
      :key="entry.item_id"
      :title="entry.name"
      :description="entry.description"
    >
      <template v-if="entry.image" #header>
        <img :src="entry.image" alt="" width="520">
      </template>
      <template #footer>
        <p v-if="entry.price !== undefined">{{ formatPrice(entry.price) }}</p>
        <UButton
          label="View details"
          :aria-label="'View details for ' + entry.name"
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-arrow-up-right"
          @click="emit('select', entry.item_id)"
        />
      </template>
    </UPageCard>
  </UPageGrid>
</template>

<script setup lang="ts">
import type { MenuItem } from 'fireux-kitchens/models/menu'

const props = defineProps<{ items: MenuItem[]; currency: string }>()
const emit = defineEmits<{ select: [id: string] }>()

const formatter = computed(() => new Intl.NumberFormat('en-CH', {
  style: 'currency',
  currency: props.currency,
  currencyDisplay: 'code',
}))

function formatPrice(price: number) {
  return formatter.value.format(price)
}
</script>
