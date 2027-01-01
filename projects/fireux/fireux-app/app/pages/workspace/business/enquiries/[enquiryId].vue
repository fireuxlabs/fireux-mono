<!-- projects/fireux/fireux-app/app/pages/workspace/business/enquiries/[enquiryId].vue -->
<template>
  <WorkspaceRecords v-slot="{ parent, home }">
    <EnquiryDetail v-if="parent.type === 'business'" :key="enquiryId" :parent="{ type: parent.type, id: parent.id }" :id="enquiryId" :back-to="`${home}/enquiries`" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({ workspace: 'business', props: true })
defineProps<{ enquiryId: string }>()
</script>
