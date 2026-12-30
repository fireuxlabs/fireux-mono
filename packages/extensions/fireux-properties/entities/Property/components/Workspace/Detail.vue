<!-- packages/extensions/fireux-properties/entities/Property/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail
    label="Property"
    :entity="property"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  >
    <template #title>
      <PropertyPill v-if="property" :property="property" />
    </template>
    <template #create="{ submit, loading }">
      <PropertyWorkspaceCreate :loading="loading" @submit="submit" />
    </template>
  </WorkspaceDetail>
</template>

<script setup lang="ts">
const { property, status, refresh, create, update } = usePropertyWorkspace()
</script>
