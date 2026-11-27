<template>
  <UCard>
    <template #header><h2>App membership</h2></template>

    <UAlert v-if="failed" color="error" title="Could not read App membership" />
    <UAlert v-else-if="membership === undefined" title="Loading App membership" />
    <UAlert v-else-if="membership === null" title="No membership in this App" />
    <dl v-else>
      <dt>Role</dt>
      <dd>{{ membership.role }}</dd>
      <dt>Subscription</dt>
      <dd>{{ membership.subscription }}</dd>
    </dl>
    <slot name="actions" />
  </UCard>
</template>

<script setup lang="ts">
import type { AppUser } from '../../../shared/app-user/models/app-user.model'

defineProps<{
  membership: Pick<AppUser, 'role' | 'subscription'> | null | undefined
  failed: boolean
}>()
</script>
