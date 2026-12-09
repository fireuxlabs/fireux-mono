<!-- projects/misebox/misebox-app/app/components/Kitchen/WorkspaceDetail.vue -->
<template>
  <template v-if="kitchen">
    <Teleport to="#workspace-entity-name">
      {{ kitchen.name }}
    </Teleport>
    <KitchenDetailCard :kitchen="kitchen" />
  </template>
</template>

<script setup lang="ts">
const { data: kitchen } = useKitchenWorkspace().detail()
</script>
