<!-- projects/misebox/misebox-app/app/components/Kitchen/Workspace/Index.vue -->
<template>
  <KitchenCollection
    :creation-enabled="creationEnabled"
    :open-kitchen="openKitchen"
    sign-in-to="/account"
  />
</template>

<script setup lang="ts">
const session = useAuth()
const selection = useKitchenSelection()
const creationEnabled = import.meta.dev && Boolean(useRuntimeConfig().public.firebaseAuth.emulatorUrl)

function openKitchen(id: string) {
  const user = session?.user.value
  if (!session?.ready.value || !user) return
  selection.value = { id, uid: user.uid }
  return navigateTo('/workspace')
}
</script>
