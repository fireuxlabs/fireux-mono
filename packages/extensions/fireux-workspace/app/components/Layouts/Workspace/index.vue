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
            <slot v-if="!workspace.requiresEntity.value || currentEntity" />
            <p v-else-if="workspace.pending.value" role="status">Loading Workspace…</p>
            <UEmpty
              v-else
              :title="workspace.error.value ? 'Could not open your Workspace' : workspace.emptyTitle"
              :actions="workspace.emptyActions"
            />
          </UContainer>
          <slot v-else />
        </main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script lang="ts">
import type { Ref } from 'vue'
import type { ButtonProps, DropdownMenuItem, NavigationMenuItem } from '@nuxt/ui'

export type WorkspaceContext = {
  useSelection: () => Readonly<Ref<string | undefined>>
  useWorkspace: (id?: string) => {
    entity: Readonly<Ref<{ name: string } | null | undefined>>
    navigation: Readonly<Ref<NavigationMenuItem[]>>
    requiresEntity: Readonly<Ref<boolean>>
    pending: Readonly<Ref<boolean>>
    error: Readonly<Ref<unknown>>
    emptyTitle: string
    emptyActions: ButtonProps[]
    label: string
    choices?: Readonly<Ref<DropdownMenuItem[] | undefined>>
  }
}
</script>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  entity?: { name: string }
  entityId?: string
  persistent?: boolean
  context?: WorkspaceContext
}>(), { persistent: true })

const workspace = props.context?.useWorkspace(props.entityId)
const currentEntity = computed(() => workspace?.entity.value ?? props.entity)
const choices = computed(() => workspace?.choices?.value)
</script>

<style scoped>
.workspace-sidebar-footer {
  display: grid;
  justify-items: start;
  gap: var(--spacing);
  inline-size: 100%;
}

</style>
