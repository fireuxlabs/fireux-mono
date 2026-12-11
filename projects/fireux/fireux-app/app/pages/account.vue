<!-- projects/fireux/fireux-app/app/pages/account.vue -->
<template>
  <UContainer>
    <UPage>
      <UPageHeader title="Account" />
      <UPageBody>
        <AuthDetail sign-in-label="Sign in with Google" :provider="googleProvider" />
        <UserDetail :terms-url="termsUrl" :privacy-url="privacyUrl" />
        <AppUserDetail />
        <details v-if="identityJson">
          <summary>Identity JSON</summary>
          <pre><code>{{ JSON.stringify(identityJson, null, 2) }}</code></pre>
        </details>
      </UPageBody>
    </UPage>
  </UContainer>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

const googleProvider = new GoogleAuthProvider()
const { termsUrl, privacyUrl } = useRuntimeConfig().public.profileConsent
const identityJson = import.meta.dev ? (() => {
  const { ready, uid } = useAuth()
  const { detail: user } = useUser()
  const { detail: appUser } = useAppUser()

  return computed(() => ({
    auth: { ready: ready.value, uid: uid.value ?? null },
    user: {
      data: user.data.value ?? null,
      status: user.status.value,
      error: user.error.value ? { statusCode: user.error.value.statusCode ?? null } : null,
    },
    appUser: {
      data: appUser.data.value ?? null,
      status: appUser.status.value,
      error: appUser.error.value ? { statusCode: appUser.error.value.statusCode ?? null } : null,
    },
  }))
})() : undefined
</script>
