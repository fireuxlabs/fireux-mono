<!-- packages/extensions/fireux-workspace/app/components/Layouts/Workspace/index.vue -->
<template>
  <UDashboardGroup :persistent="persistent">
    <UDashboardSidebar>
      <template #header>
        <ULink to="/"><AppWordmark /></ULink>
      </template>
      <slot name="navigation">
        <UNavigationMenu
          v-if="currentEntity && workspace"
          :items="workspace.navigation.value"
          orientation="vertical"
          aria-label="Workspace sections"
        />
      </slot>
      <template v-if="workspace || $slots.actions" #footer>
        <div class="workspace-sidebar-footer">
          <UDropdownMenu v-if="currentEntity && choices?.length" :items="choices">
            <UButton
              :label="currentEntity.name"
              :aria-label="`Switch ${workspace?.label}, current ${workspace?.label}: ${currentEntity.name}`"
              color="neutral"
              variant="ghost"
              trailing-icon="i-lucide-chevron-down"
            />
          </UDropdownMenu>
          <span v-else-if="currentEntity && choices">{{ currentEntity.name }}</span>
          <LayoutsWorkspaceUserMenu v-if="workspace" />
          <slot name="actions" />
        </div>
      </template>
    </UDashboardSidebar>

    <UDashboardPanel>
      <template #header>
        <UDashboardNavbar :as="{ root: 'header', title: 'h1' }" :title="currentEntity?.name ?? 'Workspace'" />
      </template>
      <template #body>
        <main>
          <UContainer v-if="workspace">
            <slot v-if="state === 'ready'" />
            <p v-else-if="state === 'loading'" role="status">Loading Workspace…</p>
            <UEmpty
              v-else
              :title="state === 'error' ? 'Could not open your Workspace' : workspace.emptyTitle"
              :actions="workspace.emptyActions"
            />
          </UContainer>
          <slot v-else />
        </main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
import type { WorkspaceContent } from '../../../composables/useWorkspace'

const props = withDefaults(defineProps<{
  entity?: { name: string }
  entityId?: string
  persistent?: boolean
  acquire?: (id?: string) => WorkspaceContent
}>(), { persistent: true })

const workspace = props.acquire?.(props.entityId)
const state = useWorkspace().contentState(workspace)
const currentEntity = computed(() => workspace?.entity.value ?? props.entity)
const choices = workspace?.useSwitcher()
</script>

<style scoped>
.workspace-sidebar-footer {
  display: grid;
  justify-items: start;
  gap: var(--spacing);
  inline-size: 100%;
}
</style>
