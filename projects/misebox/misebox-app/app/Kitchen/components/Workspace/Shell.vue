<!-- projects/misebox/misebox-app/app/Kitchen/components/Workspace/Shell.vue -->
<template>
  <NuxtLayout :entity="kitchen" :persistent="false">
    <template #navigation>
      <UNavigationMenu
        v-if="inWorkspace && kitchen"
        :items="navigation"
        orientation="vertical"
        aria-label="Workspace sections"
      />
    </template>
    <template #actions>
      <div class="workspace-sidebar-footer">
        <KitchenSwitcher v-if="inWorkspace && !directKitchen" :kitchen="kitchen" />
        <WorkspaceUserMenu />
      </div>
    </template>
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
  </NuxtLayout>
</template>

<script setup lang="ts">
import KitchenSwitcher from '~/Kitchen/components/Switcher.vue'

const route = useRouter().currentRoute
const inWorkspace = computed(() => route.value.path !== '/')
const directKitchen = computed(() => route.value.meta.kitchenFromRoute === true)
const id = inWorkspace.value ? useWorkspaceKitchenId(route.value) : undefined
const { kitchen: { data: kitchen, error, pending } } = useKitchenWorkspace(id)
const navigation = computed(() => {
  const base = directKitchen.value && kitchen.value
    ? `/kitchens/${encodeURIComponent(kitchen.value.id)}`
    : '/workspace'
  return getWorkspaceNavigation(route.value.path, base, kitchen.value)
})
</script>
