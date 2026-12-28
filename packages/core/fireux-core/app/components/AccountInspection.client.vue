<!-- packages/core/fireux-core/app/components/AccountInspection.client.vue -->
<template>
  <UCollapsible>
    <template #default="{ open }">
      <UButton label="Current Firebase identity · JSON" color="neutral" variant="ghost" :trailing-icon="open ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'" />
    </template>
    <template #content>
      <pre class="overflow-auto rounded-md bg-muted p-4 text-sm">{{ JSON.stringify(identity, null, 2) }}</pre>
    </template>
  </UCollapsible>
</template>

<script setup lang="ts">
const { user } = useAuth()

// Omit embedded credentials, signed query parameters and fragments.
function publicPhotoURL(value: string | null) {
  const url = value && URL.parse(value)
  return url && /^https?:$/.test(url.protocol) ? url.origin + url.pathname : null
}

const identity = computed(() => {
  if (!user.value) return null
  const { uid, displayName, email, photoURL, isAnonymous, emailVerified, providerData } = user.value
  return {
    uid, displayName, email, photoURL: publicPhotoURL(photoURL), isAnonymous, emailVerified,
    providerData: providerData.map(({ providerId, uid, displayName, email, photoURL }) => ({
      providerId, uid, displayName, email, photoURL: publicPhotoURL(photoURL),
    })),
  }
})
</script>
