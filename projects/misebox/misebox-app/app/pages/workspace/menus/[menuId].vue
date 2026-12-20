<template>
  <KitchenMenuDetail :menu-id="menuId" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const route = useRoute()
const menuId = computed(() => typeof route.params.menuId === 'string' ? route.params.menuId : undefined)
</script>
