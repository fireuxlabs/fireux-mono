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
import AppDetailCard from './Detail/Card.vue'

const { appId } = useRuntimeConfig().public.fireux
const source = import.meta.dev ? useState<string | null>('app-detail-source', () => null) : undefined
const { data, status, error } = await useFetch(
  `/api/apps/${encodeURIComponent(appId)}`,
  { key: `app-detail:${appId}`, retry: 0,
    onResponse: source ? ({ response }) => {
      source.value = response.headers.get('X-FireUX-Data-Source')
    } : undefined,
  },
)
</script>
