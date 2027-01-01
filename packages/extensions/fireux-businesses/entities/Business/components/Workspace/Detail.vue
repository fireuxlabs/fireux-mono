<!-- packages/extensions/fireux-businesses/entities/Business/components/Workspace/Detail.vue -->
<template>
  <WorkspaceIdentityDetail
    label="Business"
    :logo-path="business && `/api/business/${encodeURIComponent(business.id)}/logo`"
    :entity="business"
    :status="status"
    :refresh="refresh"
    :create="auth?.emulatorConfig ? create : undefined"
    :update="auth?.emulatorConfig ? update : undefined"
  >
    <template #title>
      <BusinessPill v-if="business" :business="business" />
    </template>
  </WorkspaceIdentityDetail>
</template>

<script setup lang="ts">
const { auth } = useAuth()
const { business, status, refresh, create, update } = useBusinessWorkspace()
</script>
