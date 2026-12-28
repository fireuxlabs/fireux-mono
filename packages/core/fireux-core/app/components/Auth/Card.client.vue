<!-- packages/core/fireux-core/app/components/Auth/Card.client.vue -->
<template>
  <UPageCard
    v-if="auth"
    :as="{ root: 'section', title: 'h2' }"
    v-bind="heading"
    class="w-full max-w-lg rounded-2xl shadow-sm"
    :ui="{
      container: 'min-w-0 p-6 sm:p-10',
      wrapper: 'items-center text-center',
      leading: 'mb-5 rounded-full bg-primary/10 p-4',
      leadingIcon: 'size-7',
      title: 'text-2xl tracking-tight',
      description: 'mt-2 text-balance text-base',
      footer: 'w-full pt-7'
    }"
  >
    <template v-if="user && !user.isAnonymous" #description>
      <UUser
        :name="user.displayName || user.email || 'Signed in'"
        :description="user.displayName ? user.email ?? undefined : undefined"
        :avatar="{ src: user.photoURL ?? undefined }"
        orientation="vertical"
        size="3xl"
        class="items-center wrap-anywhere"
        :ui="{ avatar: 'size-16', name: 'text-2xl font-semibold tracking-tight', description: 'mt-1 text-sm' }"
      />
    </template>

    <template #footer>
      <p v-if="user === undefined" role="status">Checking sign-in…</p>
      <AuthActions v-else />
    </template>
  </UPageCard>
  <UEmpty v-else variant="naked" title="Sign-in is turned off for this app." />
</template>

<script setup lang="ts">
const { auth, user } = useAuth()

const heading = computed(() => {
  if (user.value === null) return {
    icon: 'i-lucide-log-in',
    title: 'Welcome back',
    description: 'Sign in to pick up where you left off.',
  }
  if (user.value?.isAnonymous) return {
    icon: 'i-lucide-user-round',
    title: 'Guest account',
    description: 'Sign in to keep your work and access it on other devices.',
  }
})
</script>
