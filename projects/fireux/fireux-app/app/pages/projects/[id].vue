<template>
  <LayoutsWorkspacePage title="Project workspace" :links="links">
    <template #actions>
      <UButton to="/projects" label="My projects" color="neutral" variant="outline" />
    </template>

    <NuxtPage />
  </LayoutsWorkspacePage>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const route = useRoute()
const links = computed(() => {
  const overview = `/projects/${encodeURIComponent(String(route.params.id))}`
  return [
    { label: 'Overview', to: overview, exact: true },
    { label: 'Ecosystems', to: `${overview}/ecosystems`, exact: true },
  ]
})
</script>
