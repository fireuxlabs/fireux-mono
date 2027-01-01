<!-- packages/extensions/fireux-workspace/app/pages/workspace/identity.vue -->
<template>
  <WorkspaceEntry
    v-slot="{ record }" :label="label" :initial-name="`My ${label}`"
    :entity="entity" :status="status" :refresh="refresh" :create="create"
  >
    <WorkspaceIdentityDetail
      v-slot="logo" :entity="record" :label="label" :fields="fields" :update="update"
      :logo-path="`/api/${workspace}/${encodeURIComponent(record.id)}/logo`"
    >
      <Cell v-bind="logo" />
    </WorkspaceIdentityDetail>
  </WorkspaceEntry>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Identity', icon: 'i-lucide-badge', order: 5 },
})

const { workspace } = useWorkspaceRoute()
const { Cell, label, entity, fields, status, refresh, create, update } = inject<ReturnType<typeof useWorkspaceIdentity>>('workspaceIdentity')!
</script>
