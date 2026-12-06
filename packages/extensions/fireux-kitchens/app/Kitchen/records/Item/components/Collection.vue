<!-- packages/extensions/fireux-kitchens/app/Kitchen/records/Item/components/Collection.vue -->
<template>
  <template v-if="items?.length">
    <UFieldGroup role="group" aria-label="Item layout">
      <UButton label="Pill" color="neutral" :variant="expanded ? 'outline' : 'solid'" :aria-pressed="!expanded" @click="expanded = false" />
      <UButton label="Card" color="neutral" :variant="expanded ? 'solid' : 'outline'" :aria-pressed="expanded" @click="expanded = true" />
    </UFieldGroup>
    <UPageGrid v-if="expanded">
      <ItemCard
        v-for="item in displayItems"
        :key="item.id"
        :item="item"
        :to="itemTo(item.id)"
      />
    </UPageGrid>
    <div v-else>
      <ItemPill
        v-for="item in displayItems"
        :key="item.id"
        :item="item"
        :to="itemTo(item.id)"
      />
    </div>
  </template>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../../../../../shared/Kitchen/records/Item/item.model'

const props = defineProps<{ items?: KitchenItem[]; basePath: string }>()
const expanded = ref(false)
const displayItems = computed(() => props.items?.map(item => ({ ...item, price: undefined })))

function itemTo(id: string) {
  return `${props.basePath.replace(/\/$/, '')}/${encodeURIComponent(id)}`
}
</script>
