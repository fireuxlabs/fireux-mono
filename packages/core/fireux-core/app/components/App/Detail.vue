<template>
  <AppDetailCard v-if="data" :app="data" />
</template>

<script setup lang="ts">
const { data } = await useFetch('/api/app', {
  key: 'app-detail',
  retry: 0,
  onResponse: useDataSourceDiagnostics('app-detail-source'),
})
</script>
