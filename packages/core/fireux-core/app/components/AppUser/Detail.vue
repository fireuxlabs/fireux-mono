<template>
  <AppUserDetailCard v-if="data" :membership="data" />
  <AppUserCreate
    v-else-if="user && canCreate"
    :key="user.uid"
    @created="data = $event"
  />
  <UAlert v-else-if="error && !missing" role="alert" color="error" variant="subtle" title="Could not load your membership." />
  <UEmpty v-else-if="user && missing" title="You haven’t joined this app" description="Joining is unavailable here." size="sm" variant="naked" />
  <UEmpty v-else-if="user && !error" role="status" loading title="Loading your membership…" size="sm" variant="naked" />
</template>

<script setup lang="ts">
const session = useAuth()
const user = computed(() => session?.ready.value ? session.user.value : null)
const { data, error } = useAuthRead('/api/app-user/detail')
const errorDetails = computed(() =>
  (error.value?.data as { data?: { code?: string; creationAvailable?: boolean } } | undefined)?.data
)

const missing = computed(() =>
  error.value?.statusCode === 404 && errorDetails.value?.code === 'APP_MEMBERSHIP_NOT_FOUND'
)
const canCreate = computed(() => missing.value && errorDetails.value?.creationAvailable === true)
</script>
