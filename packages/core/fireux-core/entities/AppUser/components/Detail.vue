<!-- packages/core/fireux-core/entities/AppUser/components/Detail.vue -->
<template>
  <template v-if="data">
    <AppUserDetailCard :membership="data" />
    <slot />
  </template>
  <AppUserCreate
    v-else-if="uid && canJoin"
    :key="uid"
    :join-app="join"
    :submitting="joining"
  />
  <UAlert v-else-if="error && !missing" role="alert" color="error" variant="subtle" title="Could not load your membership." />
  <UEmpty v-else-if="missing" title="You haven’t joined this app" description="Joining is unavailable here." size="sm" variant="naked" />
  <UEmpty v-else-if="status === 'pending'" role="status" loading title="Loading your membership…" size="sm" variant="naked" />
</template>

<script setup lang="ts">
const { uid } = useAuth()
const { join, joining, detail: { data, status, error, missing, canJoin } } = useAppUser()
</script>
