<!-- projects/misebox/misebox-app/app/app.vue -->
<template>
  <UApp>
    <KitchenWorkspaceShell v-if="route.meta.layout === 'workspace'" :key="experienceKey">
      <NuxtPage />
    </KitchenWorkspaceShell>
    <NuxtLayout v-else :key="experienceKey">
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import KitchenWorkspaceShell from '~/Kitchen/components/Workspace/Shell.vue'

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
