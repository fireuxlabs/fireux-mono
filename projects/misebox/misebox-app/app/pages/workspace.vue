<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <NuxtPage v-slot="{ Component }">
    <component :is="Component" v-if="overview" />
    <UProgress v-else-if="!mounted" />
    <component :is="Component" v-else-if="entrance || kitchenId" :key="entrance ? 'entry' : workspaceKey" />
    <UAlert v-else-if="error" color="error" title="Could not load your Kitchen." />
    <UProgress v-else-if="!auth.ready.value || (auth.uid.value && !membership?.myWorkspaces.length)" />
    <UEmpty v-else title="Open your Kitchen first">
      <template #actions><UButton to="/workspace" label="Open Kitchen" /></template>
    </UEmpty>
  </NuxtPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { auth, appUserDetail, kitchenId, error } = useKitchenWorkspace()
const membership = appUserDetail.data
const route = useRoute()
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const entrance = computed(() => ['/', '/workspace', '/workspace/'].includes(route.path))
const overview = computed(() => route.path.replace(/\/$/, '') === '/workspace/overview')
const workspaceKey = computed(() => `${auth.uid.value}:${kitchenId.value}`)
</script>
