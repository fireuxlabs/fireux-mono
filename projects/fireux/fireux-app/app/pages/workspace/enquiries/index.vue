<!-- projects/fireux/fireux-app/app/pages/workspace/enquiries/index.vue -->
<template>
  <WorkspaceRecords v-slot="{ parent, home }">
    <EnquiryCollection v-if="parent.type === 'project'" :parent="{ type: parent.type, id: parent.id }" :customers-to="`${home}/customers`"
      :enquiry-to="id => `${home}/enquiries/${encodeURIComponent(id)}`" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Enquiries', icon: 'i-lucide-inbox', order: 20 },
})
</script>
