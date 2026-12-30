<!-- packages/core/fireux-core/entities/App/components/Collection.vue -->
<template>
  <UPageGrid>
    <AppCell
      v-for="app in apps"
      :key="app.id"
      :app="app"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: apps } = await useApp().read()
</script>
