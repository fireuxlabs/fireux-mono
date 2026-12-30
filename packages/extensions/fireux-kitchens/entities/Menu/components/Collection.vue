<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Collection.vue -->
<template>
  <UPageGrid>
    <KitchenMenuCell
      v-for="menu in menus"
      :key="menu.id"
      :kitchen-id="kitchenId"
      :menu="menu"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const props = defineProps<{ kitchenId: string }>()
const { data: menus } = await useMenu(() => props.kitchenId).read()
</script>
