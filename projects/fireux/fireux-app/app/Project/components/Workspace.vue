<!-- projects/fireux/fireux-app/app/Project/components/Workspace.vue -->
<template>
  <NuxtLayout :entity="project">
    <template #navigation>
      <UNavigationMenu :items="navigation" orientation="vertical" aria-label="Workspace sections" />
    </template>
    <nav aria-label="Workspace navigation">
      <UButton to="/projects" label="My projects" color="neutral" variant="outline" />
    </nav>
    <slot />
  </NuxtLayout>
</template>

<script setup lang="ts">
const { id: param } = useRouter().currentRoute.value.params
const id = typeof param === 'string' ? param : undefined
const { project: { data: project } } = useProjectWorkspace(id)
const home = `/projects/${encodeURIComponent(id ?? '')}`
const navigation = [
  { label: 'Overview', to: home, exact: true },
  { label: 'Ecosystems', to: `${home}/ecosystems`, exact: true },
]
</script>
