<!-- projects/misebox/misebox-app/app/pages/workspace/services.vue -->
<template>
  <ServiceCollection :id="id" :menus-path="menusPath" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const id = useWorkspaceKitchenId()
const menusPath = useRoute().path.replace(/\/services\/?$/, '/menus')
</script>
