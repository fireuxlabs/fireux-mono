<!-- packages/extensions/fireux-workspace/app/layouts/workspace.vue -->
<template>
  <UDashboardGroup>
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

    <UDashboardPanel>
      <template #body>
        <main>{{ message }}</main>
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>

<script setup lang="ts">
import { useWorkspace } from '../composables/useWorkspace'

const { useEntityWorkspace = useWorkspace } = defineProps<{ useEntityWorkspace?: () => string }>()
const message = useEntityWorkspace()
const hasAccount = useRouter().hasRoute('account')
const auth = useAuth()
const user = computed(() => auth?.ready.value ? auth.user.value : null)
</script>
