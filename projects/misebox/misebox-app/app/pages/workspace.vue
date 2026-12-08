<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <NuxtLayout name="workspace" :title="title" :navigation="navigation">
    <KitchenWorkspaceOverview v-model:title="title" :section="section?.label" />
  </NuxtLayout>
</template>

<script setup lang="ts">
const route = useRoute()
const title = ref('Workspace')

const sections = [
  { id: 'items', label: 'Items', icon: 'i-lucide-package' },
  { id: 'menus', label: 'Menus', icon: 'i-lucide-book-open' },
  { id: 'services', label: 'Services', icon: 'i-lucide-store' },
  { id: 'orders', label: 'Orders', icon: 'i-lucide-receipt' },
]
const section = computed(() => sections.find(entry => entry.id === route.query.section))
const navigation = computed(() => [
  { label: 'Overview', icon: 'i-lucide-layout-dashboard', to: { path: route.path }, active: !section.value },
  ...sections.map(entry => ({
    label: entry.label,
    icon: entry.icon,
    to: { path: route.path, query: { section: entry.id } },
    active: section.value === entry,
  })),
])

definePageMeta({
  alias: '/',
  layout: false,
})
</script>
