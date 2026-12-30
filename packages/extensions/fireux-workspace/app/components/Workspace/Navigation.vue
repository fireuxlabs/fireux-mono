<!-- packages/extensions/fireux-workspace/app/components/Workspace/Navigation.vue -->
<template>
  <UNavigationMenu :items="items" orientation="vertical" aria-label="Workspace" />
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()
const { workspaceTo } = useWorkspace()
const destinations = useRouter().getRoutes().flatMap(({ path, aliasOf, meta }) => {
  if (aliasOf || !meta.navigation || !path.startsWith('/workspace/') || path.includes(':')) return []
  return [{ ...meta.navigation, to: path }]
}).sort((a, b) => a.order - b.order || a.to.localeCompare(b.to))

const items = computed(() => {
  const page = route.matched.at(-1)
  const path = page?.aliasOf?.path ?? page?.path ?? route.path
  const entries: NavigationMenuItem[] = []
  for (const { label, icon, to, group } of destinations) {
    const link = { label, icon, to: workspaceTo(to), active: path === to || path.startsWith(to + '/') }
    if (!group) {
      entries.push(link)
      continue
    }
    const parent = entries.find(item => item.children && item.label === group)
    if (parent?.children) parent.children.push(link)
    else entries.push({ label: group, icon, defaultOpen: true, children: [link] })
  }
  return entries
})
</script>
