<template>
  <NuxtLayout
    name="workspace"
    title="Project workspace"
    collection-to="/projects"
    collection-label="My projects"
    :links="links"
  >
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const route = useRoute()
const links = computed(() => {
  const overview = `/projects/${encodeURIComponent(String(route.params.id))}`
  return [
    { label: 'Overview', to: overview, exact: true },
    { label: 'Ecosystems', to: `${overview}/ecosystems`, exact: true },
  ]
})
</script>
