<!-- projects/misebox/misebox-app/app/components/Workspace/Footer.vue -->
<template>
  <KitchenPill v-if="kitchen" :kitchen="kitchen" to="/workspace" />
  <UserPill />
</template>

<script setup lang="ts">
const { kitchen } = useKitchenWorkspace()
</script>
