<!-- projects/bringli/bringli-app/app/components/App/Wordmark.vue -->
<template>
  <strong>{{ app.name }}</strong>
</template>

<script setup lang="ts">
const { app } = useAppConfig()
</script>
