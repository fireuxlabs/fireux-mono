<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup :persistent="persistent">
    <UDashboardSidebar>
      <template #header>
        <ULink to="/">
          <AppWordmark />
        </ULink>
      </template>
      <slot name="navigation" />
      <template v-if="$slots.actions" #footer>
        <slot name="actions" />
      </template>
    </UDashboardSidebar>

    <LayoutsWorkspace :entity="entity">
      <slot />
    </LayoutsWorkspace>
  </UDashboardGroup>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ entity?: { name: string }, persistent?: boolean }>(), {
  persistent: true,
})
</script>
