<!-- packages/extensions/fireux-kitchens/app/Kitchen/records/Item/components/Detail.vue -->
<template>
  <ItemDetail v-if="item" :item="item" :currency="item.currency_code">
    <template v-if="editable" #default>
      <KitchenItemEdit :key="item.id" :item="item" :update="update" />
    </template>
  </ItemDetail>
</template>

<script setup lang="ts">
import type { KitchenItem, KitchenItemChanges } from '../../../../../shared/Kitchen/records/Item/item.model'

defineProps<{
  item?: KitchenItem
  editable: boolean
  update: (changes: KitchenItemChanges) => Promise<void> | undefined
}>()
</script>
