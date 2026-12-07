<!-- projects/misebox/misebox-app/app/Kitchen/components/Workspace/Setup.vue -->
<template>
  <UPageCard as="section" title="Set up your kitchen">
    <UForm :state="form" :validate="validate" :disabled="busy || creating" @submit="submit">
      <UFormField label="Kitchen name" name="name" required>
        <UInput v-model="form.name" maxlength="80" />
      </UFormField>
      <UAlert v-if="authError || error" color="error" role="alert" :title="authError || error" />
      <UButton
        type="submit"
        :label="user ? 'Create kitchen' : 'Get started'"
        :disabled="!form.name.trim()"
        :loading="busy || creating"
      />
      <UButton
        v-if="ready && !user"
        type="button"
        label="Already have a kitchen? Sign in"
        color="neutral"
        variant="link"
        :disabled="busy"
        @click="signIn()"
      />
    </UForm>
  </UPageCard>

  <template v-if="user && started">
    <UserCreate
      v-if="profile.canCreate.value && termsUrl && privacyUrl"
      :key="user.uid"
      :terms-url="termsUrl"
      :privacy-url="privacyUrl"
      :create-profile="profile.create"
      :submitting="profile.creating.value"
      @vue:before-unmount="profile.cancelCreation"
    />
    <AppUserCreate
      v-if="profile.data.value && membership.canJoin.value"
      :key="user.uid"
      :join-app="membership.join"
      :submitting="membership.joining.value"
      @vue:before-unmount="membership.cancelJoin"
    />
  </template>
</template>

<script setup lang="ts">
import { GoogleAuthProvider } from 'firebase/auth'

const auth = useAuth()
const { user, ready, busy, error: authError } = auth ?? {}
const { create, creating, cancelCreation } = useKitchen()
const profile = useUser()
const membership = useAppUser()
const selection = useKitchenSelection()
const router = useRouter()
const { termsUrl, privacyUrl } = useRuntimeConfig().public.profileConsent
const pendingName = useState('misebox:guest-kitchen-name', () => '')
const form = reactive({ name: '' })
const started = ref(false)
const error = ref('')
const google = new GoogleAuthProvider()

// The Workspace remounts on sign-in. Carry only the guest's unsaved name across it.
watch(() => user?.value?.uid, (uid) => {
  if (!uid || !pendingName.value) return
  form.name = pendingName.value
  pendingName.value = ''
  started.value = true
}, { immediate: true })

onScopeDispose(cancelCreation)

function validate({ name }: typeof form) {
  const length = name.trim().length
  return length < 1 || length > 80
    ? [{ name: 'name', message: 'Enter a kitchen name of up to 80 characters.' }]
    : []
}

async function submit() {
  if (!ready?.value || busy?.value || creating.value) return
  error.value = ''
  started.value = true
  const name = form.name.trim()
  const uid = user?.value?.uid
  if (!uid) return signIn(name)

  try {
    const kitchen = await create({ name })
    if (!kitchen || user?.value?.uid !== uid) return
    selection.value = { id: kitchen.id, uid }
    await router.push('/workspace')
  } catch (cause) {
    if (user?.value?.uid !== uid) return
    error.value = (cause as { statusCode?: number } | null)?.statusCode === 503
      ? 'Kitchen creation is unavailable in this preview.'
      : 'Could not create your kitchen. Please try again.'
  }
}

async function signIn(name = '') {
  pendingName.value = name
  await auth?.signIn(google)
  if (!user?.value) pendingName.value = ''
}
</script>
