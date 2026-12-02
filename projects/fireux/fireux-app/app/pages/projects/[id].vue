<template>
  <LayoutsWorkspace title="Project workspace" :navigation="navigation">
    <template #actions>
      <UButton to="/projects" label="My projects" color="neutral" variant="outline" />
    </template>

    <NuxtPage />
  </LayoutsWorkspace>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const route = useRoute()
const navigation = computed(() => {
  const overview = `/projects/${encodeURIComponent(String(route.params.id))}`
  return [
    { label: 'Overview', to: overview, exact: true },
    { label: 'Ecosystems', to: `${overview}/ecosystems`, exact: true },
  ]
})
</script>
