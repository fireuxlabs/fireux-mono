<!-- packages/extensions/fireux-workspace/app/components/Layouts/Workspace/UserMenu.vue -->
<template>
  <UDropdownMenu v-if="user" :items="items">
    <UButton
      :label="name"
      :aria-label="`User menu for ${name}`"
      :avatar="{ src: user.photoURL ?? undefined, icon: 'i-lucide-user-round' }"
      :loading="auth?.busy.value"
      color="neutral"
      variant="ghost"
      trailing-icon="i-lucide-chevron-down"
    />
  </UDropdownMenu>
  <UButton v-else to="/account" label="Account" color="neutral" variant="ghost" icon="i-lucide-user-round" />
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const { auth } = useWorkspace()
const user = computed(() => auth?.ready.value ? auth.user.value : null)
const name = computed(() => user.value?.displayName || user.value?.email || 'Signed in')

const items: DropdownMenuItem[] = [
  { label: 'Account', icon: 'i-lucide-user-round', to: '/account' },
  { label: 'Sign out', icon: 'i-lucide-log-out', onSelect: () => auth?.signOut() },
]
</script>
