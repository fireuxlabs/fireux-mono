<!-- packages/extensions/fireux-workspace/app/components/Workspace/DashboardSidebar.vue -->
<template>
  <UDashboardSidebar>
    <template #header>
      <AppWordmark />
    </template>
    <UNavigationMenu
      :items="navigation"
      orientation="vertical"
      aria-label="Workspace"
    />
    <slot name="navigation" />
    <template #footer>
      <UUser
        :name="name"
        :avatar="{ src: avatar, icon: 'i-lucide-user-round' }"
        size="sm"
      />
    </template>
  </UDashboardSidebar>
</template>

<script setup lang="ts">
const navigation = [
  { label: 'Overview', icon: 'i-lucide-layout-dashboard', to: '/workspace/overview' },
  { label: 'Identity & Brand', icon: 'i-lucide-badge', to: '/workspace/identity' },
  { label: 'Team', icon: 'i-lucide-users', to: '/workspace/team' },
  { label: 'Settings', icon: 'i-lucide-settings', to: '/workspace/settings' },
]

const { auth, user: { detail: { data: profile } } } = useWorkspace()
const account = computed(() => {
  const user = auth.user.value
  return auth.ready.value && user && !user.isAnonymous ? user : null
})
const name = computed(() => account.value
  ? profile.value?.display_name || account.value.displayName || 'Signed in'
  : 'Guest')
const avatar = computed(() => account.value
  ? profile.value?.avatar || account.value.photoURL || undefined
  : undefined)
</script>
