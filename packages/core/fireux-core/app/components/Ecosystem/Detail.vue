<template>
  <UCard>
    <template #header><h2>Ecosystem</h2></template>

    <UAlert v-if="status === 'pending'" title="Loading Ecosystem" />
    <UAlert v-else-if="error?.statusCode === 404" title="Ecosystem not found" />
    <UAlert v-else-if="error" color="error" title="Could not read Ecosystem" />
    <UPageCard v-else-if="data" :description="data.description">
      <template #title><h3>{{ data.name }}</h3></template>
      <template v-if="data.image_url" #leading>
        <UAvatar :src="data.image_url" :alt="data.name" />
      </template>
      <template v-if="data.website_url" #footer>
        <UButton :to="data.website_url" variant="link" label="Visit website" />
      </template>
    </UPageCard>
  </UCard>
</template>

<script setup lang="ts">
const source = import.meta.dev ? useState<string | null>('ecosystem-detail-source', () => null) : undefined
const { data, status, error } = await useFetch('/api/ecosystem', {
  key: 'ecosystem-detail',
  retry: 0,
  onResponse: source ? ({ response }) => {
    source.value = response.headers.get('X-FireUX-Data-Source')
  } : undefined,
})
</script>
