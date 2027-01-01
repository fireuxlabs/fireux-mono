<!-- packages/extensions/fireux-workspace/app/pages/workspace/identity.vue -->
<template>
  <WorkspaceIdentityDetail
    :label="label"
    :initial-name="`My ${label}`"
    :entity="entity"
    :logo-path="entity && `/api/${workspace}/${encodeURIComponent(entity.id)}/logo`"
    :fields="fields"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  />
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Identity', icon: 'i-lucide-badge', order: 5 },
})

const { workspace } = useWorkspaceRoute()
const { label, entity, fields, status, refresh, create, update } = inject<ReturnType<typeof useWorkspaceIdentity>>('workspaceIdentity')!
</script>
