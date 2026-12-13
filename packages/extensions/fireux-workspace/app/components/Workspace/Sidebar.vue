<!-- packages/extensions/fireux-workspace/app/components/Workspace/Sidebar.vue -->
<template>
  <UDashboardSidebar>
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
        <UUser
          :to="hasAccount ? '/account' : undefined"
          :name="name"
          :avatar="{ src: avatar, icon: 'i-lucide-user-round' }"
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

const { auth } = useWorkspace()
const account = computed(() => {
  const user = auth.user.value
  return auth.ready.value && user && !user.isAnonymous ? user : null
})
const name = computed(() => account.value
  ? account.value.displayName || 'Signed in'
  : 'Guest')
const avatar = computed(() => account.value
  ? account.value.photoURL || undefined
  : undefined)
</script>
