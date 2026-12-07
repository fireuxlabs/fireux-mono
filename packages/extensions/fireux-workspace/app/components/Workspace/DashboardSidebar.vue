<!-- packages/extensions/fireux-workspace/app/components/Workspace/DashboardSidebar.vue -->
<template>
  <UDashboardSidebar>
    <template #header>
      <AppWordmark />
    </template>
    <slot />
    <template v-if="hasAccount || $slots.switcher" #footer>
      <div>
        <div v-if="$slots.switcher"><slot name="switcher" /></div>
        <UUser
          v-if="hasAccount"
          to="/account"
          aria-label="My account"
          :name="user ? user.displayName || user.email || 'Signed in' : 'My account'"
          :description="user ? 'My account' : undefined"
          :avatar="{ src: avatar, icon: 'i-lucide-user-round' }"
          size="sm"
        />
      </div>
    </template>
  </UDashboardSidebar>
</template>

<script setup lang="ts">
const hasAccount = useRouter().hasRoute('account')
const auth = useAuth()
const { data: profile } = useUser()
const user = computed(() => auth?.ready.value ? auth.user.value : null)
const avatar = computed(() => profile.value?.avatar || user.value?.photoURL || undefined)
</script>
