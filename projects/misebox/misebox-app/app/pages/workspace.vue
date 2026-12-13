<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <UProgress v-if="!mounted" />
  <NuxtPage v-else-if="entrance || kitchenId" :key="entrance ? 'entry' : workspaceKey" />
  <UAlert v-else-if="appUser.detail.error.value" color="error" title="Could not load your Kitchen." />
  <UProgress v-else-if="!auth.ready.value || (auth.uid.value && !appUser.detail.data.value)" />
  <UEmpty v-else title="Open your Kitchen first">
    <template #actions><UButton to="/workspace" label="Open Kitchen" /></template>
  </UEmpty>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { auth, appUser, kitchenId } = useKitchenWorkspace()
const route = useRoute()
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const entrance = computed(() => ['/', '/workspace', '/workspace/'].includes(route.path))
const workspaceKey = computed(() => `${auth.uid.value}:${kitchenId.value}`)
</script>
