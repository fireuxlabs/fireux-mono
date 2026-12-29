<!-- packages/extensions/fireux-workspace/app/pages/workspace/overview.vue -->
<template>
  <UPage>
    <UPageHeader title="Overview" />
    <UPageBody>
      <UPageList divide>
        <UPageCard
          v-for="reference in current?.myWorkspaces"
          :key="`${reference.type}:${reference.id}`"
          :title="reference.type"
          :description="reference.id"
          variant="ghost"
        >
          <template v-if="reference.type === workspace" #footer>
            <UButton
              :label="reference.id === entityId ? 'Open current' : 'Open'"
              :to="{ path: '/workspace', query: { workspaceId: reference.id } }"
            />
          </template>
        </UPageCard>
      </UPageList>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Overview', icon: 'i-lucide-layout-dashboard', order: 0 },
})

const { workspace } = useAppConfig().app
const { current, entityId } = useWorkspace()
</script>
