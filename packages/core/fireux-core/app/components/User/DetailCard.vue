<template>
  <UCard>
    <template #header><h2>User Detail</h2></template>

    <UPageCard :description="user.bio || undefined">
      <template #title>
        <h3>{{ user.display_name || 'User profile' }}</h3>
      </template>
      <template v-if="user.avatar" #leading>
        <UAvatar :src="user.avatar" :alt="user.display_name || 'User avatar'" />
      </template>
      <template v-if="user.handle" #footer>
        <p>@{{ user.handle }}</p>
      </template>
    </UPageCard>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{
  user: { handle: string; display_name: string; bio: string; avatar: string }
}>()
</script>
