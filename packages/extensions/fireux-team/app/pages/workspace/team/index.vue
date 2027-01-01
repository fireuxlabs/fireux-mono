<!-- packages/extensions/fireux-team/app/pages/workspace/team/index.vue -->
<template>
  <WorkspaceRecords v-slot="{ parent, home }">
    <TeamMemberCollection :parent="parent" :member-to="id => `${home}/team/${encodeURIComponent(id)}`" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({
  navigation: { label: 'Team', icon: 'i-lucide-contact-round', order: 25 },
})
</script>
