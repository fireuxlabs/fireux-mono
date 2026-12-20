<template>
  <UButton
    v-if="property"
    :label="property.name"
    icon="i-lucide-house"
    to="/workspace"
    color="neutral"
    variant="ghost"
  />
</template>

<script setup lang="ts">
const { property } = usePropertyWorkspace()
</script>
