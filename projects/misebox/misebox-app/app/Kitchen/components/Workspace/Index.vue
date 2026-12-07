<!-- projects/misebox/misebox-app/app/Kitchen/components/Workspace/Index.vue -->
<template>
  <UPageHeader :as="{ title: 'h2' }" title="Your kitchens" />
  <p v-if="status === 'idle' || pending" role="status">Loading your kitchens…</p>
  <UAlert v-else-if="error" title="Could not load your kitchens." role="alert">
    <template #actions>
      <UButton label="Try again" @click="() => refresh()" />
    </template>
  </UAlert>
  <template v-else>
    <UEmpty v-if="!kitchens?.length" title="No kitchens yet" size="sm" variant="naked" />
    <KitchenCollection :creation-enabled="creationAvailable" :open-kitchen="openKitchen" :show-heading="false" />
    <p v-if="creationStatus === 'idle' || checkingCreation" role="status">Checking kitchen creation availability…</p>
    <UAlert v-else-if="creationError" title="Could not check kitchen creation availability." role="alert">
      <template #actions>
        <UButton label="Try again" @click="() => refreshCreation()" />
      </template>
    </UAlert>
    <p v-else-if="!creationAvailable">Kitchen creation is unavailable here.</p>
  </template>
</template>

<script setup lang="ts">
const session = useAuth()
const { $firebaseFetch } = useNuxtApp()
const accountId = session?.accountId.value
const creationPath = '/api/kitchen/creation'
const selection = useKitchenSelection()
const router = useRouter()
const { data: kitchens, error, pending, refresh, status } = useKitchen()
const {
  data: creation,
  error: creationError,
  pending: checkingCreation,
  refresh: refreshCreation,
  status: creationStatus,
} = useFetch(creationPath, {
  $fetch: $firebaseFetch,
  key: `${accountId ?? ''}:${creationPath}`,
  server: false,
  serialize: false,
  enabled: () => Boolean(accountId && accountId === session?.accountId.value),
  watch: false,
  dedupe: 'defer',
})
const creationAvailable = computed(() => creationStatus.value === 'success' && creation.value?.creationAvailable === true)
const uid = computed(() => accountId === session?.accountId.value ? accountId : undefined)

watch([uid, status, kitchens, selection], ([accountId, state, available, saved]) => {
  if (accountId && state === 'success' && saved?.uid === accountId && !available?.some(kitchen => kitchen.id === saved.id)) {
    selection.value = null
  }
}, { immediate: true })

function openKitchen(id: string) {
  if (!uid.value || !kitchens.value?.some(kitchen => kitchen.id === id)) return
  selection.value = { id, uid: uid.value }
  return router.push('/workspace')
}
</script>
