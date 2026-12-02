<template>
  <WorkspaceItem :id="id" :base-path="basePath" :item-id="String(route.params.itemId)" />
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const route = useRoute()
const id = String(route.params.id)
const basePath = `/kitchens/${encodeURIComponent(id)}`
</script>
