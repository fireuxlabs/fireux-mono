<template>
  <EcosystemDetailCard v-if="data" :ecosystem="data" />
</template>

<script setup lang="ts">
const { data } = await useFetch('/api/ecosystem', {
  key: 'ecosystem-detail',
  retry: 0,
  onResponse: useDataSourceDiagnostics('ecosystem-detail-source'),
})
</script>
