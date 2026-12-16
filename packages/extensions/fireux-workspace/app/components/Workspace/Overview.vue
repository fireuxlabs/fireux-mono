<!-- packages/extensions/fireux-workspace/app/components/Workspace/Overview.vue -->
<template>
  <UPage>
    <UPageHeader title="Overview" />
    <UPageBody>
      <UProgress v-if="loading" aria-label="Loading Workspaces" />
      <UEmpty v-else-if="!uid" title="Sign in to view your Workspaces" />
      <UEmpty v-else-if="missing" title="Open your Workspace to get started">
        <template #actions><UButton to="/workspace" label="Open Workspace" /></template>
      </UEmpty>
      <UAlert v-else-if="error" color="error" title="Could not load your Workspaces." />
      <UEmpty v-else-if="!membership?.myWorkspaces.length" title="No Workspaces yet" />
      <UPageList v-else divide>
        <UPageCard
          v-for="reference in membership.myWorkspaces"
          :key="`${reference.type}:${reference.id}`"
          :title="reference.type"
          :description="reference.id"
          variant="ghost"
        />
      </UPageList>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
const { auth: { ready, uid }, appUserDetail } = useWorkspace()
const { data: membership, error, missing } = appUserDetail
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const loading = computed(() => !mounted.value || !ready.value || (!!uid.value && !membership.value && !error.value))
</script>
