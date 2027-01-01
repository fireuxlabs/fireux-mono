<!-- packages/extensions/fireux-businesses/entities/Business/components/Workspace/Detail.vue -->
<template>
  <WorkspaceEntry
    v-slot="{ record }" label="Business" :entity="business" :status="status"
    :refresh="refresh" :create="auth?.emulatorConfig ? create : undefined"
  >
    <WorkspaceIdentityDetail
      v-slot="{ logoSrc }" label="Business" :entity="record"
      :logo-path="`/api/business/${encodeURIComponent(record.id)}/logo`"
      :update="auth?.emulatorConfig ? update : undefined"
    >
      <BusinessCell :business="record" :logo-src="logoSrc" :to="false" />
    </WorkspaceIdentityDetail>
  </WorkspaceEntry>
</template>

<script setup lang="ts">
const { auth } = useAuth()
const { business, status, refresh, create, update } = useBusinessWorkspace()
</script>
