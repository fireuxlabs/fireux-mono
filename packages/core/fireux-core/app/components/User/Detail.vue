<template>
  <UCard>
    <template #header><h2>User Detail</h2></template>

    <UAlert v-if="failed" color="error" title="Could not read your User profile" />
    <UAlert v-else-if="user === undefined" title="Loading User profile" />
    <UAlert v-else-if="user === null" title="No FireUX User profile found" />
    <UPageCard v-else :description="user.bio || undefined">
      <template #title><h3>{{ user.display_name || 'User profile' }}</h3></template>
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
import type { User } from '../../../shared/user/models/user.model'

defineProps<{
  user: User | null | undefined
  failed: boolean
}>()
</script>
