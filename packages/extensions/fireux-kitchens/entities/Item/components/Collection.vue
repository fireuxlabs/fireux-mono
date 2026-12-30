<!-- packages/extensions/fireux-kitchens/entities/Item/components/Collection.vue -->
<template>
  <UPageGrid>
    <KitchenItemCell
      v-for="item in items"
      :key="item.id"
      :kitchen-id="kitchenId"
      :item="item"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string }>()
const { data: items } = await useItem(() => props.kitchenId).read()
</script>
