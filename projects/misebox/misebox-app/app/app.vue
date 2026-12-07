<!-- projects/misebox/misebox-app/app/app.vue -->
<template>
  <UApp>
    <NuxtLayout :key="experienceKey">
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const session = useAuth()
if (session) syncKitchenSelection(session)

const route = useRouter().currentRoute
const selection = useKitchenSelection()
const experienceKey = computed(() => {
  const { meta, params, path } = route.value
  const uid = session?.accountId.value
  if (meta.layout !== 'workspace' || path === '/') return JSON.stringify([uid])

  const id = meta.kitchenFromRoute ? params.id : selection.value?.id
  return JSON.stringify([uid, id])
})
</script>
