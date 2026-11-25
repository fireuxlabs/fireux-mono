<template>
  <UCard>
    <template #header><h2>My App</h2></template>

    <UAlert v-if="read.status === 'loading'" title="Loading App" />
    <UAlert v-else-if="read.status === 'setup'" title="Configure the local Firestore emulator" />
    <UAlert v-else-if="read.status === 'missing'" title="App not found" />
    <UAlert v-else-if="read.status === 'error'" color="error" title="Could not read App" />
    <AppDetailCard v-else-if="read.status === 'ready'" :app="read.app" />
  </UCard>
</template>

<script setup lang="ts">
import { doc, getDoc } from 'firebase/firestore'
import AppDetailCard from 'fireux-core/runtime/app/components/Detail/Card.vue'
import { readAppDetail } from '../app-display'

const { appId, ecosystemId } = useRuntimeConfig().public.fireux
const { $firestore } = useNuxtApp()

const read = ref<
  | { status: 'loading' | 'setup' | 'missing' | 'error' }
  | { status: 'ready'; app: NonNullable<ReturnType<typeof readAppDetail>> }
>({ status: 'loading' })

onMounted(async () => {
  if (!$firestore) {
    read.value = { status: 'setup' }
    return
  }

  try {
    const snapshot = await getDoc(doc($firestore, 'apps', appId))
    if (snapshot.metadata.fromCache) {
      read.value = { status: 'error' }
      return
    }
    if (!snapshot.exists()) {
      read.value = { status: 'missing' }
      return
    }

    const data = snapshot.data()
    if (data.ecosystem_id !== ecosystemId || data.status !== 'active') {
      read.value = { status: 'missing' }
      return
    }

    const app = readAppDetail(snapshot.id, data)
    read.value = app
      ? { status: 'ready', app }
      : { status: 'error' }
  } catch {
    read.value = { status: 'error' }
  }
})
</script>
