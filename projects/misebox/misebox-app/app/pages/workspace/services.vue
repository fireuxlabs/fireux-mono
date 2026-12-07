<!-- projects/misebox/misebox-app/app/pages/workspace/services.vue -->
<template>
  <ServiceCollection :id="id" :menus-path="menusPath" />
</template>

<script setup lang="ts">
const id = useWorkspace().id.value
const menusPath = useRoute().path.replace(/\/services\/?$/, '/menus')
</script>
