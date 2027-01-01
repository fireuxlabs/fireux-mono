<!-- packages/extensions/fireux-team/app/pages/workspace/team/[memberId].vue -->
<template>
  <WorkspaceRecords v-slot="{ parent, home }">
    <TeamMemberDetail :key="memberId" :parent="parent" :id="memberId" :back-to="`${home}/team`" />
  </WorkspaceRecords>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ memberId: string }>()
</script>
