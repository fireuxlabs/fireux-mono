<!-- projects/misebox/misebox-app/app/components/Kitchen/WorkspaceOverview.vue -->
<template>
  <UPageHeader :title="section || title || 'Workspace'" />
  <p v-if="!ready || status === 'pending'" role="status">Opening your Kitchen…</p>
  <p v-else-if="!accountId">Sign in to open your Kitchen.</p>
  <template v-else-if="status === 'error'">
    <UAlert color="error" title="Could not load your Kitchen." />
    <UButton label="Try again" @click="refresh()" />
  </template>
  <UEmpty v-else-if="firstKitchen && section" :title="`No ${section.toLowerCase()} yet`" variant="naked" />
  <KitchenDetailCard v-else-if="firstKitchen" :kitchen="firstKitchen" />
  <UEmpty v-else-if="kitchens" title="No Kitchen yet" variant="naked" />
</template>

<script setup lang="ts">
defineProps<{ section?: string }>()
const title = defineModel<string>('title')
const { auth, kitchen: { data: kitchens, status, refresh } } = useKitchenWorkspace()
const { ready, accountId } = auth ?? {}
const firstKitchen = computed(() => kitchens.value?.[0])

watchEffect(() => {
  title.value = firstKitchen.value?.name || 'Workspace'
})
</script>
