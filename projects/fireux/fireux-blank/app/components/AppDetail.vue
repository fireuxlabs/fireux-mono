<template>
  <UCard>
    <template #header><h2>My App</h2></template>

    <UAlert v-if="status === 'pending'" title="Loading App" />
    <UAlert v-else-if="error?.statusCode === 404" title="App not found" />
    <UAlert v-else-if="error" color="error" title="Could not read App" />
    <AppDetailCard v-else-if="data" :app="data" />
  </UCard>
</template>

<script setup lang="ts">
import AppDetailCard from 'fireux-core/runtime/app/components/Detail/Card.vue'

const { appId } = useRuntimeConfig().public.fireux
const { data, status, error } = await useFetch(
  `/api/apps/${encodeURIComponent(appId)}`,
  { retry: 0 },
)
</script>
