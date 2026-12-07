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
const { auth, kitchen, selectedEntity } = useKitchenWorkspace()
const firebaseUser = auth?.user
const { data: kitchens, error: kitchenError } = kitchen
const kitchenTabs = computed(() => (kitchens.value ?? []).map(entry => ({
  ...entry,
  label: entry.name,
  value: entry.id,
})))
const selectedKitchenId = computed({
  get: () => selectedEntity.value?.id,
  set: (id) => selectKitchen(kitchens.value?.find(entry => entry.id === id)),
})

function selectKitchen(entry: NonNullable<typeof kitchens.value>[number] | undefined) {
  selectedEntity.value = entry && { id: entry.id, name: entry.name }
}

watch(kitchens, (entries) => {
  selectKitchen(entries?.find(entry => entry.id === selectedKitchenId.value) ?? entries?.[0])
}, { immediate: true })

onScopeDispose(() => selectKitchen(undefined))

definePageMeta({
  alias: '/',
  layout: 'workspace',
})
</script>
