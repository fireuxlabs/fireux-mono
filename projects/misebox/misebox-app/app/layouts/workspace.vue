<!-- projects/misebox/misebox-app/app/layouts/workspace.vue -->
<template>
  <WorkspaceShell class="misebox-workspace" :items="navigation">
    <template #entity>
      <UNavigationMenu
        :items="settings"
        orientation="vertical"
        aria-label="Settings"
      />
      <UUser
        v-if="kitchenDetail.data.value"
        to="/workspace"
        :name="kitchenDetail.data.value.name"
        :avatar="{ icon: 'i-lucide-chef-hat' }"
        size="sm"
      />
    </template>

    <slot />
  </WorkspaceShell>
</template>

<script setup lang="ts">
const workspace = provideWorkspace()
const { kitchenDetail, navigation, settings } = provideKitchenWorkspace(workspace)
</script>

<style>
.misebox-workspace {
  --ui-bg: light-dark(#fbfbf7, #141e1a);
  --ui-bg-muted: light-dark(#eff2eb, #203128);
  --ui-bg-elevated: light-dark(#e4ecd8, #354834);
  --ui-bg-inverted: light-dark(#22392e, #d2e7a4);
  --ui-text-inverted: light-dark(#f9fcef, #152117);
  --ui-text-highlighted: light-dark(#1f3028, #f2f5e9);
  --ui-text: var(--ui-text-highlighted);
  --ui-text-toned: light-dark(#56665b, #b5bfaf);
  --ui-text-muted: var(--ui-text-toned);
  --ui-border: light-dark(#dce1d7, #35463b);
  --ui-border-accented: light-dark(#b6c3b5, #56665b);
  --ui-primary: light-dark(#354c40, #d2e8a9);
  --ui-radius: .375rem;
  background: var(--ui-bg);
  color: var(--ui-text);
}

.misebox-workspace .workspace-sidebar {
  --ui-bg: #1d332b;
  --ui-bg-elevated: #354c40;
  --ui-text: #dce4d9;
  --ui-text-muted: #b6c3b5;
  --ui-text-toned: #dce4d9;
  --ui-text-highlighted: #fcfbef;
  --ui-primary: #d2e8a9;
  --ui-border: #354c40;
  background: var(--ui-bg);
  color: var(--ui-text);
}
</style>
