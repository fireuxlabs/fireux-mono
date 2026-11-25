<template>
  <UButton label="Copy Debug JSON" :disabled="!debugJson" @click="copyDebug" />
</template>

<script setup lang="ts">
const { appId } = useRuntimeConfig().public.fireux
const { data: detail } = useNuxtData(`app-detail:${appId}`)
const { data: collection } = useNuxtData('app-collection')
const { data: ecosystem } = useNuxtData('ecosystem-detail')

const detailSource = useState<string | null>('app-detail-source')
const collectionSource = useState<string | null>('app-collection-source')
const ecosystemSource = useState<string | null>('ecosystem-detail-source')
const source = computed(() => {
  const bindings = [
    detail.value == null ? null : detailSource.value,
    collection.value == null ? null : collectionSource.value,
    ecosystem.value == null ? null : ecosystemSource.value,
  ].filter(Boolean)
  const [binding] = bindings
  if (bindings.some(value => value !== binding)) return null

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
  ecosystemDetail: ecosystem.value ?? null,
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
    toast.add({ title: 'Debug JSON copied' })
  } catch {
    toast.add({ title: 'Could not copy Debug JSON', color: 'error' })
  }
}
</script>
