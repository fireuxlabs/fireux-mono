<!-- projects/misebox/misebox-app/app/Kitchen/components/Workspace/Index.vue -->
<template>
  <KitchenCollection
    :creation-enabled="false"
    :open-kitchen="openKitchen"
    sign-in-to="/account"
  />
</template>

<script setup lang="ts">
const session = useAuth()
const selection = useKitchenSelection()

function openKitchen(id: string) {
  const user = session?.user.value
  if (!session?.ready.value || !user) return
  selection.value = { id, uid: user.uid }
  return navigateTo('/workspace')
}
</script>
