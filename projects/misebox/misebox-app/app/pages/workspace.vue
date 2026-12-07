<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <div>
    <h1>{{ greeting }}</h1>
    <img v-if="firebaseUser?.photoURL" :src="firebaseUser.photoURL" alt="Account avatar" width="96" height="96">
    <pre>{{ {
      auth: {
        ready: auth?.ready.value ?? false,
        signedIn: Boolean(firebaseUser),
        uid: firebaseUser?.uid ?? null,
        displayName: firebaseUser?.displayName ?? null,
        email: firebaseUser?.email ?? null,
        photoURL: firebaseUser?.photoURL ?? null,
      },
      user: profile ? {
        id: profile.id,
        displayName: profile.display_name,
        handle: profile.handle,
      } : null,
      appUser: membership ? {
        appId: membership.appId,
        role: membership.role,
        subscription: membership.subscription,
      } : null,
    } }}</pre>
  </div>
</template>

<script setup lang="ts">
const { auth, user, appUser, greeting } = useKitchenWorkspace()
const firebaseUser = auth?.user
const { data: profile } = user
const { data: membership } = appUser

definePageMeta({
  alias: '/',
  layout: 'workspace',
})
</script>
