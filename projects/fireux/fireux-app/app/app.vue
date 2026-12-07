<!-- projects/fireux/fireux-app/app/app.vue -->
<template>
  <UApp>
    <ProjectWorkspace v-if="route.meta.layout === 'workspace'" :key="experienceKey">
      <NuxtPage />
    </ProjectWorkspace>
    <NuxtLayout v-else :key="experienceKey">
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import ProjectWorkspace from '~/Project/components/Workspace.vue'

const session = useAuth()
if (session) syncProjectSelection(session)

const route = useRouter().currentRoute
const selection = useProjectSelection()
const projectId = computed(() => {
  const { meta, params } = route.value
  if (meta.layout === 'workspace' && typeof params.id === 'string') return params.id
})

watch([projectId, () => session?.accountId.value], ([id, uid]) => {
  if (id && uid && (selection.value?.id !== id || selection.value.uid !== uid)) {
    selection.value = { id, uid }
  }
}, { immediate: true, flush: 'sync' })

const experienceKey = computed(() => JSON.stringify([session?.accountId.value, projectId.value]))
</script>
