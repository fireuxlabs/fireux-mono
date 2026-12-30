<!-- packages/core/fireux-core/entities/User/components/Cell.vue -->
<template>
  <UPageCard class="record-card" variant="soft">
    <UUser name="User" :avatar="{ icon: 'i-lucide-user', alt: '' }" size="xl">
      <template #description><code>{{ user.id }}</code></template>
    </UUser>
  </UPageCard>
</template>

<script setup lang="ts">
import type { UserRead } from '../shared/user.model'

defineProps<{ user: UserRead }>()
</script>
