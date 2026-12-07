<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <div>
    <h1>{{ greeting }}</h1>
    <img v-if="avatar" :src="avatar" alt="Account avatar" width="96" height="96">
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
        avatar: profile.avatar.split(/[?#]/, 1)[0] || null,
        bio: profile.bio,
      } : null,
      appUser: membership ? {
        appId: membership.appId,
        role: membership.role,
        subscription: membership.subscription,
      } : null,
    } }}</pre>

    <section>
      <h2>Available Kitchens</h2>
      <template v-if="kitchens">
        <ul v-if="kitchens.length">
          <li v-for="entry in kitchens" :key="entry.id">
            {{ entry.name }} · <code>{{ entry.id }}</code>
          </li>
        </ul>
        <p v-else>No Kitchens are available.</p>
        <pre>{{ kitchens }}</pre>
      </template>
      <p v-else-if="kitchenError">Could not load Kitchens.</p>
      <p v-else-if="firebaseUser" role="status">Loading Kitchens…</p>
    </section>
  </div>
</template>

<script setup lang="ts">
const { auth, user, appUser, greeting, kitchen } = useKitchenWorkspace()
const firebaseUser = auth?.user
const { data: profile } = user
const { data: membership } = appUser
const { data: kitchens, error: kitchenError } = kitchen
const avatar = computed(() => profile.value?.avatar || firebaseUser?.value?.photoURL)

definePageMeta({
  alias: '/',
  layout: 'workspace',
})
</script>
