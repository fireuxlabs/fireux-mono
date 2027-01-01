<!-- projects/fireux/fireux-app/app/components/Workspace/CustomerOverview.vue -->
<template>
  <WorkspaceOverview @opening="opening = $event" />
  <EnquiryFollowUps v-if="user && entityId && !opening && (workspace === 'project' || workspace === 'business')"
    :key="JSON.stringify([user.uid, workspace, entityId])" :parent="{ type: workspace, id: entityId }" :to="`${home}/enquiries?date=due`" />
  <UButton v-if="workspace === 'project' && current?.myWorkspaces.some(ref => ref.type === 'business')"
    class="business" to="/workspace/business/overview" color="neutral" variant="outline" size="xl"
    label="Business overview" trailing-icon="i-lucide-arrow-right" />
</template>

<script setup lang="ts">
const { user } = useAuth()
const { workspace, home, entityId, current } = useWorkspace()
const opening = ref(false)
</script>

<style scoped>
.business { display: flex; width: fit-content; margin: 1rem auto; }
</style>
