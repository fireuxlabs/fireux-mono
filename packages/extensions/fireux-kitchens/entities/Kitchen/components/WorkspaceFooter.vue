<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/WorkspaceFooter.vue -->
<template>
  <footer>
    <ClientOnly>
      <UUser v-if="kitchen" :name="kitchen.name" />
      <UUser v-if="ready" :name="user && !user.isAnonymous ? user.displayName || 'Signed in' : 'Guest'" />
      <UProgress v-else aria-label="Loading account" />
    </ClientOnly>
    <UButton to="/account" label="Account" variant="link" />
  </footer>
</template>

<script setup lang="ts">
const { auth: { user, ready }, kitchenDetail: { data: kitchen } } = useKitchenWorkspace()
</script>
