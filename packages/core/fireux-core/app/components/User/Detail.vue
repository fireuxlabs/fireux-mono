<template>
  <UserDetailCard v-if="data" :user="data" />
  <UserCreate
    v-else-if="user && canCreate && termsUrl && privacyUrl"
    :key="user.uid"
    :terms-url="termsUrl"
    :privacy-url="privacyUrl"
    @created="data = $event"
  />
  <UAlert v-else-if="error && !missing" role="alert" color="error" variant="subtle" title="Could not load your profile." />
  <UEmpty v-else-if="user && missing" title="No profile yet" description="Profile creation is unavailable here." size="sm" variant="naked" />
  <UEmpty v-else-if="user && !error" role="status" loading title="Loading your profile…" size="sm" variant="naked" />
</template>

<script setup lang="ts">
defineProps<{ termsUrl?: string; privacyUrl?: string }>()

const session = useAuth()
const user = computed(() => session?.ready.value ? session.user.value : null)
const { data, error } = useAuthRead('/api/user/detail')
const errorDetails = computed(() =>
  (error.value?.data as { data?: { code?: string; creationAvailable?: boolean } } | undefined)?.data
)

const missing = computed(() =>
  error.value?.statusCode === 404 && errorDetails.value?.code === 'USER_PROFILE_NOT_FOUND'
)
const canCreate = computed(() => missing.value && errorDetails.value?.creationAvailable === true)
</script>
