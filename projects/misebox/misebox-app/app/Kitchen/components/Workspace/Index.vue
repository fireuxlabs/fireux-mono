<!-- projects/misebox/misebox-app/app/Kitchen/components/Workspace/Index.vue -->
<template>
  <UPageHeader title="Your kitchen" description="Organise your items, create menus and serve customers." />

  <p v-if="signedIn && (pending || status === 'idle')" role="status">Loading your kitchens…</p>
  <UAlert v-else-if="signedIn && error" title="Could not load your kitchens." role="alert">
    <template #actions>
      <UButton label="Try again" @click="() => refresh()" />
    </template>
  </UAlert>
  <KitchenCollection
    v-else-if="kitchens?.length"
    :creation-enabled="false"
    :open-kitchen="openKitchen"
  />
  <section v-if="!kitchens?.length" v-show="!signedIn || status === 'success'" aria-label="Kitchen setup">
    <UTabs :items="sections" size="xs" variant="link">
      <template #content="{ item }">
        <p>{{ item.description }}</p>
      </template>
    </UTabs>
    <KitchenWorkspaceSetup />
  </section>
</template>

<script setup lang="ts">
import KitchenWorkspaceSetup from './Setup.vue'

const session = useAuth()
const selection = useKitchenSelection()
const router = useRouter()
const { data: kitchens, error, pending, refresh, status } = useKitchen()
const signedIn = computed(() => session?.ready.value && session.user.value)
const sections = [
  { label: 'Overview', description: 'Set up your kitchen and see what is ready to use.' },
  { label: 'Items', description: 'Keep a list of the dishes and products your kitchen makes.' },
  { label: 'Menus', description: 'Choose what to offer and set the selling prices for each menu.' },
  { label: 'Services', description: 'Set up how customers order for collection.' },
  { label: 'Orders', description: 'See incoming collection orders in your workspace.' },
]

watch([signedIn, status, kitchens, selection], ([user, state, available, saved]) => {
  if (!user || state !== 'success' || !saved || saved.uid !== user.uid) return
  if (available?.some(kitchen => kitchen.id === saved.id)) {
    void router.replace('/workspace')
  } else {
    selection.value = null
  }
}, { immediate: true })

function openKitchen(id: string) {
  const user = signedIn.value
  if (!user) return
  selection.value = { id, uid: user.uid }
  return router.push('/workspace')
}
</script>
