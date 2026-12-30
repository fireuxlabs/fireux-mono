<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Collection.vue -->
<template>
  <UPageGrid>
    <KitchenCell
      v-for="kitchen in kitchens"
      :key="kitchen.id"
      :kitchen="kitchen"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: kitchens } = await useKitchen().read()
</script>
