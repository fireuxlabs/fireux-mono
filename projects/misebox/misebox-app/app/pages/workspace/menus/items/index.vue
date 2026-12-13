<!-- projects/misebox/misebox-app/app/pages/workspace/menus/items/index.vue -->
<template>
  <UPage>
    <template v-if="error">
      <UPageHeader title="Kitchen Items" :as="{ title: 'h2' }" />
      <UAlert color="error" title="Could not load Kitchen Items" />
    </template>
    <template v-else-if="data">
      <KitchenItemForm :key="scopeKey" label="Create Item" :submit="createItem" />
      <KitchenItemCollection :items="data.rows" :kitchen-name="data.kitchenName" base-path="/workspace/menus/items" />
      <p v-if="data.truncated">Showing the first {{ data.rows.length }} Items.</p>
    </template>
    <UPageHeader v-else title="Kitchen Items" :as="{ title: 'h2' }" />
  </UPage>
</template>

<script setup lang="ts">
const { kitchenId } = useKitchenItemWorkspace()
const { data, error, create, scopeKey } = useKitchenItemCollection(kitchenId)
async function createItem(fields: { name: string; description: string }, signal: AbortSignal) {
  const item = await create(fields, signal)
  if (item && !signal.aborted) await navigateTo(`/workspace/menus/items/${encodeURIComponent(item.id)}`)
}
</script>
