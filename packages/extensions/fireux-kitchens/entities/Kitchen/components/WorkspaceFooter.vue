<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/WorkspaceFooter.vue -->
<template>
  <footer>
    <KitchenPill v-if="kitchen" :kitchen="kitchen" to="/workspace" />
    <UserMenu />
  </footer>
</template>

<script setup lang="ts">
const { kitchenDetail: { data: kitchen } } = useKitchenWorkspace()
</script>
