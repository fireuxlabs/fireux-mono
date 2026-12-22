<!-- packages/extensions/fireux-workspace/app/components/Workspace/Navigation.vue -->
<template>
  <UNavigationMenu :items="items" orientation="vertical" aria-label="Workspace" />
</template>

<script setup lang="ts">
const route = useRoute()
const destinations = useRouter().getRoutes().flatMap(({ path, aliasOf, meta }) => {
  if (aliasOf || !meta.navigation || !path.startsWith('/workspace/') || path.includes(':')) return []
  return [{ ...meta.navigation, to: path }]
}).sort((a, b) => a.order - b.order || a.to.localeCompare(b.to))

const items = computed(() => {
  const page = route.matched.at(-1)
  const path = page?.aliasOf?.path ?? page?.path ?? route.path
  return destinations.map(({ label, icon, to }) => ({
    label, icon, to, active: path === to || path.startsWith(to + '/'),
  }))
})
</script>
