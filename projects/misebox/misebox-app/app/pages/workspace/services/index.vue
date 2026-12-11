<!-- projects/misebox/misebox-app/app/pages/workspace/services/index.vue -->
<template>
  <UPage>
    <KitchenServiceCatalogue :collection="data" :error="!!error" />
  </UPage>
</template>

<script setup lang="ts">
const { data, error } = useKitchenServiceWorkspace().collection()
</script>
