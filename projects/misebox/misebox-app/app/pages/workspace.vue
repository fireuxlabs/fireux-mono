<!-- projects/misebox/misebox-app/app/pages/workspace.vue -->
<template>
  <section>
    <h1>Available Kitchens</h1>
    <template v-if="kitchens">
      <UTabs
        v-if="kitchenTabs.length"
        v-model="selectedKitchenId"
        aria-label="Available Kitchens"
        :items="kitchenTabs"
        variant="link"
        size="sm"
      >
        <template #content="{ item }">
          <h2>{{ item.name }}</h2>
          <p>Kitchen ID <code>{{ item.id }}</code></p>
          <p v-if="item.description">{{ item.description }}</p>
          <p v-if="item.currency">Currency {{ item.currency }}</p>
        </template>
      </UTabs>
      <p v-else>No Kitchens are available.</p>
      <pre>{{ kitchens }}</pre>
    </template>
    <p v-else-if="kitchenError">Could not load Kitchens.</p>
    <p v-else-if="firebaseUser" role="status">Loading Kitchens…</p>
  </section>
</template>

<script setup lang="ts">
const { auth, kitchen } = useKitchenWorkspace()
const firebaseUser = auth?.user
const { data: kitchens, error: kitchenError } = kitchen
const kitchenTabs = computed(() => (kitchens.value ?? []).map(entry => ({
  ...entry,
  label: entry.name,
  value: entry.id,
})))
const selectedKitchenId = ref<string>()

watch(kitchenTabs, (tabs) => {
  if (!tabs.some(tab => tab.value === selectedKitchenId.value)) {
    selectedKitchenId.value = tabs[0]?.value
  }
}, { immediate: true })

definePageMeta({
  alias: '/',
  layout: 'workspace',
})
</script>
