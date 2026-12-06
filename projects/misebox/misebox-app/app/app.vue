<!-- projects/misebox/misebox-app/app/app.vue -->
<template>
  <UApp>
    <NuxtLayout :key="workspaceKey">
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const session = useAuth()
if (session) syncKitchenSelection(session)


const route = useRouter().currentRoute
const selection = useKitchenSelection()
const workspaceKey = computed(() => {
  const { meta, params } = route.value
  if (meta.layout !== 'workspace') return

  const id = meta.kitchenFromRoute ? params.id : selection.value?.id
  return JSON.stringify([session?.user.value?.uid, id])
})
</script>
