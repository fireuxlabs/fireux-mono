<!-- packages/extensions/fireux-places/entities/Place/components/Collection.vue -->
<template>
  <UPageGrid>
    <PlaceCell
      v-for="place in places"
      :key="place.id"
      :place="place"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: places } = await usePlace().read()
</script>
