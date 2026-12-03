<!-- projects/fireux/fireux-app/app/app.vue -->
<template>
  <UApp>
    <NuxtLayout :key="workspaceKey">
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
const { firebaseAuth } = useRuntimeConfig().public

const session = provideAuth(firebaseAuth, 'fireux-app-auth')
syncProjectSelection(session)

const route = useRouter().currentRoute
const selection = useProjectSelection()
const projectId = computed(() => {
  const { meta, params } = route.value
  if (meta.layout === 'workspace' && typeof params.id === 'string') return params.id
})

watch([projectId, session.ready, () => session.user.value?.uid], ([id, ready, uid]) => {
  if (id && ready && uid && (selection.value?.id !== id || selection.value.uid !== uid)) {
    selection.value = { id, uid }
  }
}, { immediate: true, flush: 'sync' })

const workspaceKey = computed(() =>
  projectId.value ? JSON.stringify([session.user.value?.uid, projectId.value]) : undefined,
)
</script>
