<!-- packages/core/fireux-core/app/components/Auth/Card.client.vue -->
<template>
  <UPageCard
    v-if="auth"
    :as="{ root: 'section', title: 'h2' }"
    v-bind="heading"
    :ui="card"
  >
    <template v-if="user && !user.isAnonymous" #description>
      <UUser
        :name="user.displayName || user.email || 'Signed in'"
        :description="user.displayName ? user.email ?? undefined : undefined"
        :avatar="{ src: user.photoURL ?? undefined }"
        orientation="vertical"
        size="3xl"
        :ui="profile"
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

<style module="card">
.root {
  inline-size: min(100%, var(--container-lg, 32rem));
  border-radius: calc(var(--ui-radius) * 4);
  box-shadow: 0 0 0 1px var(--ui-border), var(--shadow-sm);
}

.container {
  min-inline-size: 0;
  padding: calc(var(--spacing) * 6);
}

@media (min-width: 40rem) {
  .container { padding: calc(var(--spacing) * 10); }
}

.wrapper {
  align-items: center;
  text-align: center;
}

.leading {
  margin-block-end: calc(var(--spacing) * 5);
  padding: calc(var(--spacing) * 4);
  border-radius: 50%;
  background: color-mix(in oklab, var(--ui-primary) 10%, transparent);
}

.leadingIcon {
  inline-size: calc(var(--spacing) * 7);
  block-size: calc(var(--spacing) * 7);
}

.title {
  font-size: var(--text-2xl);
  line-height: var(--text-2xl--line-height);
  letter-spacing: var(--tracking-tight);
}

.description {
  margin-block-start: calc(var(--spacing) * 2);
  font-size: var(--text-base);
  line-height: var(--text-base--line-height);
  text-wrap: balance;
}

.footer {
  inline-size: 100%;
  padding-block-start: calc(var(--spacing) * 7);
}
</style>

<style module="profile">
.root {
  align-items: center;
  overflow-wrap: anywhere;
}

.avatar {
  inline-size: calc(var(--spacing) * 16);
  block-size: calc(var(--spacing) * 16);
}

.name {
  font-size: var(--text-2xl);
  line-height: var(--text-2xl--line-height);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-tight);
}

.description {
  margin-block-start: var(--spacing);
  font-size: var(--text-sm);
  line-height: var(--text-sm--line-height);
}
</style>
