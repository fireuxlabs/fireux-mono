<!-- packages/extensions/fireux-workspace/app/components/Workspace/WorkspaceDashboardSidebar.vue -->
<template>
  <UDashboardSidebar>
    <template #header>
      <AppWordmark />
    </template>
    <template v-if="hasAccount" #footer>
      <UUser
        to="/account"
        aria-label="My account"
        :name="user ? user.displayName || user.email || 'Signed in' : 'My account'"
        :description="user ? 'My account' : undefined"
        :avatar="{ src: user?.photoURL ?? undefined, icon: 'i-lucide-user-round' }"
        size="sm"
      />
    </template>
  </UDashboardSidebar>
</template>

<script setup lang="ts">
const hasAccount = useRouter().hasRoute('account')
const auth = useAuth()
const user = computed(() => auth?.ready.value ? auth.user.value : null)
</script>
