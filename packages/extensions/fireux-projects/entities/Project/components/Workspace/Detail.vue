<!-- packages/extensions/fireux-projects/entities/Project/components/Workspace/Detail.vue -->
<template>
  <WorkspaceEntry
    v-slot="{ record }" :label="label" :initial-name="initialName"
    :entity="entity" :status="status" :refresh="refresh" :create="create"
  >
    <WorkspaceIdentityDetail
      v-slot="logo" :entity="record" :label="label" :fields="fields" :update="update"
      :logo-path="`/api/project/${encodeURIComponent(record.id)}/logo`"
    >
      <Cell v-bind="logo" />
    </WorkspaceIdentityDetail>
  </WorkspaceEntry>
</template>

<script setup lang="ts">
defineProps<{ initialName?: string }>()
const { Cell, label, entity, fields, status, refresh, create, update } = inject<ReturnType<typeof useWorkspaceIdentity>>('workspaceIdentity')!
</script>
