<!-- packages/extensions/fireux-workspace/app/pages/workspace/overview.vue -->
<template>
  <UPage>
    <UPageHeader title="Overview" />
    <UPageBody>
      <UPageList divide>
        <UPageCard
          v-for="reference in current?.myWorkspaces"
          :key="`${reference.type}:${reference.id}`"
          :title="reference.type"
          :description="reference.id"
          variant="ghost"
        />
      </UPageList>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
const { current } = useWorkspace()
</script>
