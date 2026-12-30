<!-- packages/core/fireux-core/entities/AppUser/components/Cell.vue -->
<template>
  <UPageCard class="record-card" variant="soft">
    <UUser name="App user" :avatar="{ icon: 'i-lucide-user', alt: '' }" size="xl">
      <template #description><code>{{ appUser.id }}</code></template>
    </UUser>
  </UPageCard>
</template>

<script setup lang="ts">
import type { AppUserRead } from '../shared/app-user.model'

defineProps<{ appUser: AppUserRead }>()
</script>
