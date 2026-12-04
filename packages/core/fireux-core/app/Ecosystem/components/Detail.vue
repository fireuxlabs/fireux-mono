<template>
  <EcosystemDetailCard v-if="data" :ecosystem="data" />
  <UEmpty v-else-if="status === 'pending'" role="status" loading title="Loading ecosystem…" size="sm" variant="naked" />
  <UEmpty v-else-if="error" title="Ecosystem unavailable" size="sm" variant="naked">
    <template #actions>
      <UButton label="Try again" color="neutral" variant="outline" @click="refresh()" />
    </template>
  </UEmpty>
</template>

<script setup lang="ts">
const { data, error, status, refresh } = await useFetch('/api/ecosystem/detail', {
  key: 'ecosystem-detail',
  retry: 0,
  onResponse: useDataSource('ecosystem-detail-source'),
})
</script>
