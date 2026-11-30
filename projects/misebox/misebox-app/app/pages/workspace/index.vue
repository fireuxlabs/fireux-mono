<template>
  <div />
</template>

<script setup lang="ts">
const kitchenId = 'ChIJ08WSgYSjj0cRD6oE3RwUFk0'
await navigateTo(`/kitchens/${kitchenId}`, { replace: true })
</script>
