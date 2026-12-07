<!-- packages/core/fireux-core/entities/User/components/Detail.vue -->
<template>
  <template v-if="data">
    <UserDetailCard :user="data" />
    <slot />
  </template>
  <UserCreate
    v-else-if="accountId && canCreate && termsUrl && privacyUrl"
    :key="accountId"
    :terms-url="termsUrl"
    :privacy-url="privacyUrl"
    :create-profile="create"
    :submitting="creating"
    @vue:before-unmount="cancelCreation"
  />
  <UAlert v-else-if="error && !missing" role="alert" color="error" variant="subtle" title="Could not load your profile." />
  <UEmpty v-else-if="accountId && missing" title="No profile yet" description="Profile creation is unavailable here." size="sm" variant="naked" />
  <UEmpty v-else-if="accountId && !error" role="status" loading title="Loading your profile…" size="sm" variant="naked" />
</template>

<script setup lang="ts">
defineProps<{ termsUrl?: string; privacyUrl?: string }>()

const { data, error, accountId, missing, canCreate, create, creating, cancelCreation } = useUser()
</script>
