<!-- packages/core/fireux-core/app/components/AccountInspection.client.vue -->
<template>
  <URadioGroup
    v-model="preview"
    legend="Account preview · Development"
    orientation="horizontal"
    :items="['Current', 'Anonymous', 'Registered', 'Signed out']"
  />

  <Auth v-if="preview === 'Current'" />
  <UPageCard
    v-else
    as="section"
    :description="preview === 'Anonymous' ? 'Sign in with Google to keep access to your guest work on other devices.' : preview === 'Signed out' ? 'Sign in to access your account.' : undefined"
  >
    <template #title>
      <h2>{{ preview === 'Anonymous' ? 'Guest account' : preview === 'Registered' ? 'Your account' : 'Sign in' }}</h2>
    </template>
    <template v-if="preview === 'Registered'" #description>
      <UUser name="Alex Morgan" description="alex@example.com" :avatar="{}" size="lg" class="mt-3" />
    </template>
    <template #footer>
      <UButton v-if="preview === 'Registered'" label="Sign out" color="neutral" variant="outline" disabled />
      <UButton v-else :label="preview === 'Anonymous' ? 'Sign in' : 'Sign in with Google'" disabled />
    </template>
  </UPageCard>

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
const preview = ref('Current')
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
