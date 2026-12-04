<!-- packages/extensions/fireux-kitchens/app/Kitchen/records/Item/components/Detail.vue -->
<!-- build one part at atime -->
<template>
  <ItemDetail
    v-if="data"
    :item="data.item"
    :currency="data.item.currency_code"
  >
    <template v-if="data.source === 'items' && kitchen?.editingAvailable" #default>
      <KitchenItemEdit :key="data.item.id" :item="data.item" :update="update" />
    </template>
  </ItemDetail>
</template>

<script setup lang="ts">
const { data, update } = useKitchenItem()
const { data: kitchen } = useKitchen()
</script>
