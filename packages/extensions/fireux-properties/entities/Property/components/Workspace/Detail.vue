<!-- packages/extensions/fireux-properties/entities/Property/components/Workspace/Detail.vue -->
<template>
  <WorkspaceDetail
    label="Property"
    :logo-path="property && `/api/property/${encodeURIComponent(property.id)}/logo`"
    :entity="property"
    :status="status"
    :refresh="refresh"
    :create="create"
    :update="update"
  >
    <template #title>
      <PropertyPill v-if="property" :property="property" />
    </template>
  </WorkspaceDetail>
</template>

<script setup lang="ts">
const { property, status, refresh, create, update } = usePropertyWorkspace()
</script>
