<!-- projects/misebox/misebox-app/app/pages/workspace/menus/items/index.vue -->
<template>
  <UPage>
    <template v-if="error">
      <UPageHeader title="Kitchen Items" :as="{ title: 'h2' }" />
      <UAlert color="error" title="Could not load Kitchen Items" />
    </template>
    <template v-else-if="data">
      <KitchenItemCollection :items="data.rows" :kitchen-name="data.kitchenName" base-path="/workspace/menus/items" />
      <p v-if="data.truncated">Search and filters apply to the first {{ data.rows.length }} Items.</p>
    </template>
    <UPageHeader v-else title="Kitchen Items" :as="{ title: 'h2' }" />
  </UPage>
</template>

<script setup lang="ts">
const { data, error } = useKitchenItemWorkspace().collection()
</script>
