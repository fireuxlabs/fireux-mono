<!-- projects/buenohost/buenohost-app/app/components/Workspace/Footer.vue -->
<template>
  <PropertyPill v-if="property" :property="property" to="/workspace" />
  <UserPill />
</template>

<script setup lang="ts">
const { property } = usePropertyWorkspace()
</script>
