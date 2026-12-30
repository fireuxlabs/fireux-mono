<!-- packages/extensions/fireux-clients/entities/Client/components/Collection.vue -->
<template>
  <UPageGrid>
    <ClientCell
      v-for="client in clients"
      :key="client.id"
      :client="client"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: clients } = await useClient().read()
</script>
