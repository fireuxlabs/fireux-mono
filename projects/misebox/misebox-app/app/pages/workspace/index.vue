<template>
  <NuxtLayout name="workspace" app-name="Misebox" account-to="/account" :title="kitchen?.name ?? 'Misebox'" collection-to="/" collection-label="Home" :links="links">
    <template #actions>
      <UDropdownMenu v-if="kitchen && switchItems.length" :items="switchItems">
        <UButton label="Switch Kitchen" color="neutral" variant="ghost" trailing-icon="i-lucide-chevron-down" />
      </UDropdownMenu>
      <UButton to="/" label="Home" color="neutral" variant="outline" />
    </template>

    <UPage>
      <UPageHeader v-if="kitchen" title="Overview" />
      <UPageBody>
        <p v-if="!ready || (user && activeId && !kitchens && !error)" role="status">Opening Workspace…</p>
        <UAlert v-else-if="user && activeId && error" color="error" variant="subtle" title="Could not open your Workspace." />
        <KitchenDetail v-else-if="kitchen" :id="kitchen.id" :key="kitchen.id" />
        <UEmpty
          v-else
          icon="i-lucide-cooking-pot"
          :title="user ? 'Choose a Kitchen' : 'Sign in to open your Workspace'"
          :actions="[{ label: user ? 'Your Kitchens' : 'Sign in', to: user ? '/' : '/account' }]"
        />
      </UPageBody>
    </UPage>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

definePageMeta({ layout: false })

const session = useAuth()
const ready = computed(() => session?.ready.value)
const user = computed(() => ready.value ? session?.user.value : null)
const selection = useKitchenSelection()
const { data: kitchens, error } = useAuthRead('/api/kitchen/collection')
const activeId = computed(() => user.value && selection.value?.uid === user.value.uid ? selection.value.id : undefined)
const kitchen = computed(() => kitchens.value?.find(item => item.id === activeId.value))

watch([activeId, kitchens], ([id, available]) => {
  if (id && available && !available.some(item => item.id === id)) selection.value = null
}, { flush: 'sync' })

const links = computed(() => {
  if (!kitchen.value) return []
  const base = `/kitchens/${encodeURIComponent(kitchen.value.id)}`
  return [
    { label: 'Overview', to: '/workspace', exact: true },
    { label: 'Menus', to: `${base}/menus` },
    { label: 'Items', to: `${base}/items` },
    { label: 'Services', to: `${base}/services` },
  ]
})

const switchItems = computed<DropdownMenuItem[]>(() => (kitchens.value ?? [])
  .filter(item => item.id !== activeId.value)
  .map(item => ({
    label: item.name,
    onSelect: () => {
      if (user.value) selection.value = { id: item.id, uid: user.value.uid }
    },
  })))
</script>
