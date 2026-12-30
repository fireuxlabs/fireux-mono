<!-- packages/core/fireux-core/entities/AppUser/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="`App user ${appUser.id}`"
  />
</template>

<script setup lang="ts">
import type { AppUserRead } from '../shared/app-user.model'

defineProps<{
  appUser: AppUserRead
}>()
</script>
