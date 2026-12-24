<!-- projects/misebox/misebox-app/app/pages/menus/index.vue -->
<template>
  <UContainer class="py-8 sm:py-12 space-y-12">
    <KitchenMenuCollection standalone />
    <KitchenMenuDiscover />
  </UContainer>
</template>

<script setup lang="ts">
useHead({ title: 'Menu Studio · Misebox' })
</script>
