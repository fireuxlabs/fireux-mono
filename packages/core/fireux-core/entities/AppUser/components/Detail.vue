<!-- packages/core/fireux-core/entities/AppUser/components/Detail.vue -->
<template>
  <template v-if="data">
    <AppUserDetailCard :membership="data" />
    <slot />
  </template>
  <AppUserCreate
    v-else-if="accountId && canJoin"
    :key="accountId"
    :join-app="join"
    :submitting="joining"
    @vue:before-unmount="cancelJoin"
  />
  <UAlert v-else-if="error && !missing" role="alert" color="error" variant="subtle" title="Could not load your membership." />
  <UEmpty v-else-if="accountId && missing" title="You haven’t joined this app" description="Joining is unavailable here." size="sm" variant="naked" />
  <UEmpty v-else-if="accountId && !error" role="status" loading title="Loading your membership…" size="sm" variant="naked" />
</template>

<script setup lang="ts">
const { data, error, accountId, missing, canJoin, join, joining, cancelJoin } = useAppUser()
</script>
