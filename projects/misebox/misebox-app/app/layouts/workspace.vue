<!-- projects/misebox/misebox-app/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup :persistent="false">
    <UDashboardSidebar>
      <template #header>
        <ULink to="/">
          <AppWordmark />
        </ULink>
      </template>
      <UNavigationMenu
        v-if="inWorkspace && kitchen"
        :items="navigation"
        orientation="vertical"
        aria-label="Workspace sections"
      />
      <template #footer>
        <div class="workspace-sidebar-footer">
          <KitchenSwitcher v-if="inWorkspace && !directKitchen" :kitchen="kitchen" />
          <WorkspaceUserMenu />
          <AppAttribution />
        </div>
      </template>
    </UDashboardSidebar>

    <LayoutsWorkspace :entity="kitchen">
      <UContainer>
        <div v-show="!inWorkspace || kitchen">
          <slot />
        </div>
        <UEmpty
          v-if="inWorkspace && !kitchen && !pending"
          :title="error ? 'Could not open your Workspace' : 'Choose a Kitchen'"
          :actions="[{ label: 'Your Kitchens', to: '/kitchens' }]"
        />
      </UContainer>
    </LayoutsWorkspace>
  </UDashboardGroup>
</template>

<script setup lang="ts">
import { AppAttribution } from '#components'
import KitchenSwitcher from '~/Kitchen/components/Switcher.vue'

const route = useRoute()
const inWorkspace = computed(() => route.path !== '/')
const directKitchen = computed(() => route.meta.kitchenFromRoute === true)
const id = inWorkspace.value ? useWorkspaceKitchenId(useRouter().currentRoute.value) : undefined
const { kitchen: { data: kitchen, error, pending } } = useKitchenWorkspace(id)
const navigation = computed(() => {
  const base = directKitchen.value && kitchen.value
    ? `/kitchens/${encodeURIComponent(kitchen.value.id)}`
    : '/workspace'
  return getWorkspaceNavigation(route.path, base, kitchen.value)
})
</script>
