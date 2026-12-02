<template>
  <LayoutsWorkspace app-name="Misebox" account-to="/account" :title="kitchen?.name ?? 'Misebox'" :navigation="navigation">
    <template #brand>
      <AppWordmark fallback-name="Misebox" />
    </template>

    <template #entity>
      <UDropdownMenu v-if="kitchen && switchItems.length" :items="switchItems">
        <UButton
          :label="kitchen.name"
          :aria-label="`Switch Kitchen, current Kitchen: ${kitchen.name}`"
          color="neutral"
          variant="ghost"
          trailing-icon="i-lucide-chevron-down"
        />
      </UDropdownMenu>
      <span v-else-if="kitchen">{{ kitchen.name }}</span>
    </template>

    <template #actions>
      <UButton to="/" label="Home" color="neutral" variant="outline" />
    </template>

    <NuxtPage v-if="kitchen" :key="JSON.stringify([user?.uid, kitchen.id])" :kitchen-id="kitchen.id" />
    <UPage v-else>
      <UPageBody>
        <p v-if="!ready || (user && activeId && !kitchens && !error)" role="status">Opening Workspace…</p>
        <UAlert v-else-if="user && activeId && error" color="error" variant="subtle" title="Could not open your Workspace." />
        <UEmpty
          v-else
          icon="i-lucide-cooking-pot"
          :title="user ? 'Choose a Kitchen' : 'Sign in to open your Workspace'"
          :actions="[{ label: user ? 'Your Kitchens' : 'Sign in', to: user ? '/' : '/account' }]"
        />
      </UPageBody>
    </UPage>
  </LayoutsWorkspace>
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

definePageMeta({ layout: false })

const route = useRoute()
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

const navigation = computed(() => kitchen.value ? getWorkspaceNavigation(route.path) : [])

const switchItems = computed<DropdownMenuItem[]>(() => {
  const uid = user.value?.uid
  if (!uid) return []
  return (kitchens.value ?? [])
    .filter(item => item.id !== activeId.value)
    .map(item => ({
      label: item.name,
      onSelect: () => {
        if (user.value?.uid === uid) selection.value = { id: item.id, uid }
      },
    }))
})
</script>
