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

  const uid = session?.user.value?.uid
  if (route.value.path === '/') return JSON.stringify([uid])

  const id = meta.kitchenFromRoute ? params.id : selection.value?.id
  return JSON.stringify([uid, id])
})
</script>
