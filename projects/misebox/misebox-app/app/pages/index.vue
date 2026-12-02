<template>
  <NuxtLayout name="workspace" title="Misebox" account-to="/account" :navigation="navigation">
    <template #brand>
      <AppWordmark fallback-name="Misebox" />
    </template>

    <template #entity>
      <UDropdownMenu v-if="kitchenChoices.length" :items="kitchenChoices">
        <UButton
          :label="activeKitchen?.name ?? 'Choose a Kitchen'"
          :aria-label="activeKitchen ? `Choose a Kitchen, current Kitchen: ${activeKitchen.name}` : undefined"
          color="neutral"
          variant="ghost"
          trailing-icon="i-lucide-chevron-down"
        />
      </UDropdownMenu>
    </template>

    <UPage>
      <UPageHeader
        v-if="user"
        title="Your Kitchens"
        description="Choose a Kitchen to start working."
      />
      <UPageBody>
        <p v-if="!ready" role="status">Checking sign-in…</p>
        <UEmpty
          v-else-if="!user"
          icon="i-lucide-cooking-pot"
          title="Sign in to open your Kitchens"
          :actions="[{ label: 'Sign in', to: '/account' }]"
        />
        <UAlert v-else-if="error" color="error" variant="subtle" title="Could not load your Kitchens." />
        <p v-else-if="!kitchens" role="status">Loading Kitchens…</p>
        <UEmpty
          v-else-if="!kitchens.length"
          icon="i-lucide-cooking-pot"
          title="No Kitchens available"
          :actions="[{ label: 'Account', to: '/account' }]"
        />
        <UPageGrid v-else>
          <UPageCard
            v-for="kitchen in kitchens"
            :key="kitchen.id"
            :title="kitchen.name"
            :description="kitchen.description || undefined"
          >
            <UButton label="Open Workspace" color="neutral" variant="outline" @click="openKitchen(kitchen.id)" />
          </UPageCard>
        </UPageGrid>
        <KitchenCreate v-if="user && kitchens && creationEnabled" :key="user.uid" @created="openKitchen($event.id)" />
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
const creationEnabled = import.meta.dev && Boolean(useRuntimeConfig().public.firebaseAuth.emulatorUrl)

const activeKitchen = computed(() => {
  const selected = selection.value
  if (!selected || selected.uid !== user.value?.uid) return
  return kitchens.value?.find(kitchen => kitchen.id === selected.id)
})
const navigation = computed(() => activeKitchen.value ? getWorkspaceNavigation('/') : [])

const kitchenChoices = computed<DropdownMenuItem[]>(() => {
  const uid = user.value?.uid
  if (!uid) return []
  return (kitchens.value ?? []).map(kitchen => ({
    label: kitchen.name,
    onSelect: () => {
      if (user.value?.uid === uid) return openKitchen(kitchen.id)
    },
  }))
})

async function openKitchen(id: string) {
  if (!user.value) return
  selection.value = { id, uid: user.value.uid }
  await navigateTo('/workspace')
}
</script>
