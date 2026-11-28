<template>
  <UCard>
    <template #header><h2>App membership</h2></template>

    <dl>
      <dt>Role</dt>
      <dd>{{ membership.role }}</dd>
      <dt>Subscription</dt>
      <dd>{{ membership.subscription }}</dd>
    </dl>
  </UCard>
</template>

<script setup lang="ts">
defineProps<{
  membership: { role: string; subscription: string }
}>()
</script>
