<!-- packages/core/fireux-core/entities/App/components/Detail.vue -->
<template>
  <AppDetailCard v-if="data" :app="data" />
  <UEmpty v-else-if="status === 'pending'" role="status" loading title="Loading app…" size="sm" variant="naked" />
  <UEmpty v-else-if="error" title="App unavailable" size="sm" variant="naked">
    <template #actions>
      <UButton label="Try again" color="neutral" variant="outline" @click="refresh()" />
    </template>
  </UEmpty>
</template>

<script setup lang="ts">
const { data, error, status, refresh } = await useApp()
</script>
