<!-- packages/core/fireux-core/app/components/User/Menu.client.vue -->
<template>
  <UProgress v-if="!ready" aria-label="Loading account" />
  <UButton v-else-if="!user" to="/account" label="Sign in" icon="i-lucide-user" color="neutral" variant="ghost" />
  <UDropdownMenu v-else :key="user.uid" :items="items" :content="{ align: 'start', collisionPadding: 12 }">
    <UButton
      :label="name"
      trailing-icon="i-lucide-chevrons-up-down"
      color="neutral"
      variant="ghost"
      block
    >
      <template #leading>
        <UAvatar :src="user.photoURL || undefined" alt="" icon="i-lucide-user" size="2xs" />
      </template>
    </UButton>
  </UDropdownMenu>
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import { signOut } from 'firebase/auth'
import { useFirebaseAuth } from 'vuefire'

const { user, ready } = useAuth()
const auth = useFirebaseAuth()
const colorMode = useColorMode()
const toast = useToast()
const router = useRouter()
const name = computed(() => user.value?.isAnonymous ? 'Guest' : user.value?.displayName?.trim() || 'Signed in')

const modes = [
  { label: 'Light', icon: 'i-lucide-sun', value: 'light' },
  { label: 'Dark', icon: 'i-lucide-moon', value: 'dark' },
  { label: 'System', icon: 'i-lucide-monitor', value: 'system' },
]

const items = computed<DropdownMenuItem[][]>(() => {
  const account = toRaw(user.value)
  const menu: DropdownMenuItem[][] = [[
    { label: 'My account', icon: 'i-lucide-user', to: '/account' },
    {
      label: 'Appearance',
      icon: 'i-lucide-sun-moon',
      children: modes.map(mode => ({
        label: mode.label,
        icon: mode.icon,
        type: 'checkbox' as const,
        checked: colorMode.preference === mode.value,
        onSelect() { colorMode.preference = mode.value },
      })),
    },
  ]]

  if (account && !account.isAnonymous) {
    menu.push([{
      label: 'Sign out',
      icon: 'i-lucide-log-out',
      async onSelect() {
        if (!auth || auth.currentUser !== account) return
        try {
          await router.replace('/account')
          if (router.currentRoute.value.path !== '/account' || auth.currentUser !== account) return
          await signOut(auth)
        } catch {
          toast.add({ title: 'Could not sign out.', color: 'error' })
        }
      },
    }])
  }

  return menu
})
</script>
