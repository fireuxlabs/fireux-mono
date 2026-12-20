<template>
  <UButton
    v-if="agency"
    :label="agency.name"
    icon="i-lucide-building-2"
    to="/workspace"
    color="neutral"
    variant="ghost"
  />
</template>

<script setup lang="ts">
const { agency } = useAgencyWorkspace()
</script>
