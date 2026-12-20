<template>
  <ClientOnly>
    <KitchenDetail :kitchen-detail="kitchenDetail" />
  </ClientOnly>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', alias: '/' })

const { kitchenDetail } = useKitchenWorkspace('enter')
</script>
