<!-- projects/misebox/misebox-app/app/layouts/workspace.vue -->
<template>
  <WorkspaceShell :items="navigation">
    <template #entity>
      <UNavigationMenu
        :items="settings"
        orientation="vertical"
        aria-label="Settings"
      />
      <UUser
        v-if="kitchen.data.value"
        to="/workspace"
        :name="kitchen.data.value.name"
        :avatar="{ icon: 'i-lucide-chef-hat' }"
        size="sm"
      />
    </template>

    <slot />
  </WorkspaceShell>
</template>

<script setup lang="ts">
const workspace = provideWorkspace()
const { kitchen, navigation, settings } = provideKitchenWorkspace(workspace)
</script>
