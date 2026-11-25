<template>
  <UButton label="Copy App Debug JSON" :disabled="!debugJson" @click="copyDebug" />
</template>

<script setup lang="ts">
const { appId } = useRuntimeConfig().public.fireux
const { data: detail } = useNuxtData(`app-detail:${appId}`)
const { data: collection } = useNuxtData('app-collection')

const detailSource = useState<string | null>('app-detail-source')
const collectionSource = useState<string | null>('app-collection-source')
const source = computed(() => {
  const detailBinding = detail.value == null ? null : detailSource.value
  const collectionBinding = collection.value == null ? null : collectionSource.value
  if (detailBinding && collectionBinding && detailBinding !== collectionBinding) return null

  const binding = detailBinding ?? collectionBinding
  return binding ? JSON.parse(binding) as {
    projectId: string
    databaseId: string
    source: 'emulator' | 'live'
    developmentDatabase: boolean
  } : null
})
const debugJson = computed(() => source.value ? JSON.stringify({
  ...source.value,
  appDetail: detail.value ?? null,
  appCollection: collection.value ?? null,
}, null, 2) : undefined)
const toast = useToast()

watch(source, (binding, _, onCleanup) => {
  if (!binding?.developmentDatabase) return
  const indicator = toast.add({
    title: binding.source === 'emulator' ? 'Firestore emulator' : 'Firestore development database',
    description: `${binding.projectId} / ${binding.databaseId}`,
    color: binding.source === 'emulator' ? 'warning' : 'info',
    duration: 0,
    close: false,
  })
  onCleanup(() => toast.remove(indicator.id))
}, { immediate: true })

async function copyDebug() {
  if (!debugJson.value) return

  try {
    await navigator.clipboard.writeText(debugJson.value)
    toast.add({ title: 'App debug JSON copied' })
  } catch {
    toast.add({ title: 'Could not copy App debug JSON', color: 'error' })
  }
}
</script>
