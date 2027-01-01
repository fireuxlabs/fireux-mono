<!-- projects/fireux/fireux-app/app/pages/workspace/business/customers/index.vue -->
<template>
  <WorkspaceRecords v-slot="{ parent, home }">
    <CustomerCollection v-if="parent.type === 'business'" :parent="{ type: parent.type, id: parent.id }" :customer-to="id => `${home}/customers/${encodeURIComponent(id)}`" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({
  workspace: 'business',
  navigation: { label: 'Customers', icon: 'i-lucide-users', order: 10 },
})
</script>
