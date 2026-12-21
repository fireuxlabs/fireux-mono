<!-- projects/fairtrace/fairtrace-app/app/components/Workspace/Footer.vue -->
<template>
  <AgencyPill v-if="agency" :agency="agency" to="/workspace" />
  <UserPill />
</template>

<script setup lang="ts">
const { agency } = useAgencyWorkspace()
</script>
