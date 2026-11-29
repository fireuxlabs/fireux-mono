<template>
  <UContainer class="workspace-collection">
    <UPageHeader title="Kitchens" />
    <nav aria-label="Account">
      <UButton to="/" label="Account" color="neutral" variant="outline" />
    </nav>
    <KitchenCollection :creation-enabled="creationEnabled" />
  </UContainer>
</template>

<script setup lang="ts">
const creationEnabled = import.meta.dev && Boolean(useRuntimeConfig().public.firebaseAuth.emulatorUrl)
</script>

<style scoped>
.workspace-collection {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block-end: calc(var(--spacing) * 10);
}
</style>
