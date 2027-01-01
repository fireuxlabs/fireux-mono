<!-- packages/extensions/fireux-workspace/app/pages/workspace/calendar.vue -->
<template>
  <WorkspaceRecords v-slot="{ parent }">
    <WorkspaceCalendar :parent="parent" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Calendar', icon: 'i-lucide-calendar-days', order: 40 },
})
</script>
