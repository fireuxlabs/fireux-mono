<!-- projects/fireux/fireux-app/app/pages/index.vue -->
<template>
  <Workspace />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
useSeoMeta({
  title: 'FireUX · Build your industry SaaS ecosystem',
  description: 'Explore how FireUX workspaces support web apps for different industries, from customer management to kitchen menus.',
})

if (import.meta.server) {
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}
</script>
