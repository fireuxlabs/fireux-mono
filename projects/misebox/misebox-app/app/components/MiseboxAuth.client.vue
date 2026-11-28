<template>
  <UCard>
    <template #header><h2>Authentication</h2></template>

    <UAlert v-if="error" color="error" :title="error" />
    <p v-if="!ready && !error">Checking sign-in…</p>
    <template v-if="ready">
      <template v-if="user">
        <UAvatar
          v-if="user.photoURL"
          :src="user.photoURL"
          :alt="user.displayName || 'Google profile picture'"
        />
        <dl>
          <dt>Firebase UID</dt>
          <dd>{{ user.uid }}</dd>
          <dt>Display name</dt>
          <dd>{{ user.displayName || 'Unavailable' }}</dd>
          <dt>Email</dt>
          <dd>{{ user.email || 'Unavailable' }}</dd>
        </dl>
      </template>
      <UButton
        :label="user ? 'Sign out' : 'Sign in with Google'"
        :loading="busy"
        @click="changeSignIn"
      />
    </template>
  </UCard>
  <UserDetail />
  <AppUserDetail />
</template>

<script setup lang="ts">
const { firebaseAuth } = useRuntimeConfig().public
const { user, ready, busy, error, changeSignIn } = provideFirebaseAuthSession(
  firebaseAuth,
  'misebox-auth'
)
</script>
