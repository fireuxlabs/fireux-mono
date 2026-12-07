<!-- projects/misebox/misebox-app/app/pages/index.vue -->
<template>
  <UserDetail v-if="signedIn" :terms-url="termsUrl" :privacy-url="privacyUrl">
    <AppUserDetail>
      <KitchenWorkspaceIndex />
    </AppUserDetail>
  </UserDetail>
  <AuthDetail v-else sign-in-label="Sign in with Google" :provider="googleProvider" />
</template>

<script setup lang="ts">
import { kitchenWorkspaceProps } from '~/utils/kitchen-workspace'
import { GoogleAuthProvider } from 'firebase/auth'
import KitchenWorkspaceIndex from '~/Kitchen/components/Workspace/Index.vue'

definePageMeta({ layout: { name: 'workspace', props: { ...kitchenWorkspaceProps, requiresEntity: false } } })

const session = useAuth()
const signedIn = computed(() => Boolean(session?.ready.value && session.user.value))
const googleProvider = new GoogleAuthProvider()
const { termsUrl, privacyUrl } = useRuntimeConfig().public.profileConsent
</script>
