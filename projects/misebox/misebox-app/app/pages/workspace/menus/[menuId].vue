<!-- projects/misebox/misebox-app/app/pages/workspace/menus/[menuId].vue -->
<template>
  <KitchenMenuDetail :menu-id="menuId" v-if="scopeKey" :key="scopeKey" />
  <KitchenWorkspaceRecovery v-else />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const { scopeKey } = useKitchenWorkspace()
const route = useRoute()
const menuId = computed(() => typeof route.params.menuId === 'string' ? route.params.menuId : undefined)
</script>
