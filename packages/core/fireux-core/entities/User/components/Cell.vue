<!-- packages/core/fireux-core/entities/User/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="`User ${user.id}`"
  />
</template>

<script setup lang="ts">
import type { UserRead } from '../shared/user.model'

defineProps<{
  user: UserRead
}>()
</script>
