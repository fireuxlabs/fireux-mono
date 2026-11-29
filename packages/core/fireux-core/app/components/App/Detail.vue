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
const { data, error, status, refresh } = await useFetch('/api/app/detail', {
  key: 'app-detail',
  retry: 0,
  onResponse: useDataSource('app-detail-source'),
})
</script>
