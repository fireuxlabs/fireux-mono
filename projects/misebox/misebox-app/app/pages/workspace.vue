<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <section>
    <template v-if="kitchens">
      <UTabs
        v-if="tabs.length"
        v-model="selectedId"
        aria-label="Available Kitchens"
        :items="tabs"
        :content="false"
        variant="link"
        size="sm"
      />
      <p v-else>No Kitchens are available.</p>
      <KitchenDetailCard v-if="selectedKitchen" :kitchen="selectedKitchen" />
    </template>
    <p v-else-if="kitchenError">Could not load Kitchens.</p>
    <p v-else-if="firebaseUser" role="status">Loading Kitchens…</p>
  </section>
</template>

<script setup lang="ts">
const { auth, kitchen, selectedId, selectedEntity: selectedKitchen, tabs } = useKitchenWorkspace()
const firebaseUser = auth?.user
const { data: kitchens, error: kitchenError } = kitchen

definePageMeta({
  alias: '/',
  layout: 'workspace',
})
</script>
