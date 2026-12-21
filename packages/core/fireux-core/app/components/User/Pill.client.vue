<!-- packages/core/fireux-core/app/components/User/Pill.client.vue -->
<template>
  <UUser
    v-if="user !== undefined"
    to="/account"
    :name="user === null ? 'Sign in' : user.isAnonymous ? 'Guest' : user.displayName?.trim() || 'Signed in'"
    :avatar="{ src: user?.photoURL || undefined, alt: '', icon: 'i-lucide-user' }"
    size="sm"
  />
</template>

<script setup lang="ts">
const { user } = useAuth()
</script>
