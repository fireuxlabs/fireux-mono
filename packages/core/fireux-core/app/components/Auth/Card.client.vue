<!-- packages/core/fireux-core/app/components/Auth/Card.client.vue -->
<template>
  <UPageCard v-if="auth" :as="{ root: 'section', title: 'h2' }" v-bind="heading">
    <template v-if="user && !user.isAnonymous" #description>
      <UUser
        :name="user.displayName || user.email || 'Signed in'"
        :description="user.displayName ? user.email ?? undefined : undefined"
        :avatar="{ src: user.photoURL ?? undefined }"
        size="lg"
        class="mbs-3"
      />
    </template>

    <template #footer>
      <p v-if="user === undefined" role="status">Checking sign-in…</p>
      <AuthActions v-else />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
const { auth, user } = useAuth()

const heading = computed(() => {
  const account = user.value
  if (account === undefined) return { title: 'Account' }
  if (!account) return { title: 'Sign in', description: 'Sign in to access your account.' }
  if (account.isAnonymous) return { title: 'Guest account', description: 'Sign in with Google to keep access to your guest work on other devices.' }
  return { title: 'Your account' }
})
</script>
