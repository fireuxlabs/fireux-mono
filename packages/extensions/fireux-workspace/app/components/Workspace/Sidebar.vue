<!-- packages/extensions/fireux-workspace/app/components/Workspace/Sidebar.vue -->
<template>
  <UDashboardSidebar class="workspace-sidebar">
    <template #header>
      <NuxtLink to="/workspace">
        <AppWordmark />
      </NuxtLink>
    </template>

    <UNavigationMenu
      :items="[...navigation, ...items]"
      orientation="vertical"
      aria-label="Workspace"
    />

    <template #footer>
      <UPageList>
        <slot />
        <UProgress v-if="!mounted || !ready" aria-label="Loading account" />
        <UUser
          v-else
          :to="hasAccount ? '/account' : undefined"
          :name="account ? account.displayName || 'Signed in' : 'Guest'"
          :avatar="{ src: account?.photoURL || undefined, icon: 'i-lucide-user-round' }"
          size="sm"
        />
      </UPageList>
    </template>
  </UDashboardSidebar>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { items = [] } = defineProps<{ items?: NavigationMenuItem[] }>()
const hasAccount = useRouter().hasRoute('account')
const navigation = [
  { label: 'Overview', icon: 'i-lucide-layout-dashboard', to: '/workspace/overview' },
]

const { auth: { user, ready } } = useWorkspace()
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const account = computed(() => user.value?.isAnonymous ? null : user.value)
</script>
