<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <div>
    <h1>{{ greeting }}</h1>
    <img v-if="user?.photoURL" :src="user.photoURL" alt="Account avatar" width="96" height="96">
    <pre>{{ {
      ready: auth?.ready.value ?? false,
      signedIn: Boolean(user),
      uid: user?.uid ?? null,
      displayName: user?.displayName ?? null,
      email: user?.email ?? null,
      photoURL: user?.photoURL ?? null,
    } }}</pre>
  </div>
</template>

<script setup lang="ts">
const { auth, greeting, user } = useKitchenWorkspace()

definePageMeta({
  alias: '/',
  layout: 'workspace',
})
</script>
