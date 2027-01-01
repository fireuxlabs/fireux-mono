<!-- packages/extensions/fireux-kitchens/entities/Item/components/Detail.vue -->
<template>
  <KitchenItemSummary v-if="item?.id === props.id" :item="item" />
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string; id: string }>()
const { data: item } = await useItem(() => props.kitchenId).read(() => props.id)
</script>
