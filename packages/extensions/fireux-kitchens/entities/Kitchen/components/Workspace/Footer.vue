<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Workspace/Footer.vue -->
<template>
  <KitchenPill v-if="kitchen" :kitchen="kitchen" to="/workspace" />
</template>

<script setup lang="ts">
const { kitchenDetail: { data: kitchen } } = useKitchenWorkspace()
</script>
