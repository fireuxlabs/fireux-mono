<!-- projects/fireux/fireux-app/app/pages/workspace/customers/index.vue -->
<template>
  <WorkspaceRecords v-slot="{ parent, home }">
    <CustomerCollection v-if="parent.type === 'project'" :parent="{ type: parent.type, id: parent.id }" :customer-to="id => `${home}/customers/${encodeURIComponent(id)}`" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Customers', icon: 'i-lucide-users', order: 10 },
})
</script>
