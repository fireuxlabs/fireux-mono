<template>
  <UPageCard as="section" :description="user.bio || undefined">
    <template #title>
      <UUser
        :name="user.display_name || 'Your profile'"
        :description="user.handle ? `@${user.handle}` : undefined"
        :avatar="{ src: user.avatar || undefined }"
        size="xl"
      >
        <template #name><h2>{{ user.display_name || 'Your profile' }}</h2></template>
      </UUser>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
defineProps<{
  user: { handle: string; display_name: string; bio: string; avatar: string }
}>()
</script>
