<!-- projects/fireux/fireux-app/app/pages/workspace/business/customers/[customerId].vue -->
<template>
  <WorkspaceRecords v-slot="{ parent, home }">
    <CustomerDetail v-if="parent.type === 'business'" :key="customerId" :parent="{ type: parent.type, id: parent.id }" :id="customerId" :back-to="`${home}/customers`"
      :enquiry-to="id => `${home}/enquiries/${encodeURIComponent(id)}`" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({ workspace: 'business', props: true })
defineProps<{ customerId: string }>()
</script>
