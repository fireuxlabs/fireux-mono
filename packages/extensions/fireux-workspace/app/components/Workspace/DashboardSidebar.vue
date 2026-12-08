<!-- packages/extensions/fireux-workspace/app/components/Workspace/DashboardSidebar.vue -->
<template>
  <UDashboardSidebar>
    <template #header>
      <AppWordmark />
    </template>
    <UNavigationMenu v-if="navigation?.length" :items="navigation" orientation="vertical" />
    <template v-if="hasAccount" #footer>
      <UUser
        to="/account"
        aria-label="My account"
        :name="accountName"
        :description="isGuest ? 'Sign in' : 'My account'"
        :avatar="{ src: avatar, icon: 'i-lucide-user-round' }"
        size="sm"
      />
    </template>
  </UDashboardSidebar>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

defineProps<{ navigation?: NavigationMenuItem[] }>()

const hasAccount = useRouter().hasRoute('account')
const { auth, user: { data: profile } } = useWorkspace()
const user = computed(() => auth?.ready.value ? auth.user.value : null)
const isGuest = computed(() => !user.value || user.value.isAnonymous)
const accountName = computed(() => isGuest.value
  ? 'Guest'
  : profile.value?.display_name || user.value?.displayName || user.value?.email || 'Signed in')
const avatar = computed(() => profile.value?.avatar || user.value?.photoURL || undefined)
</script>
