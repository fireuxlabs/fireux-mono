<template>
  <UCard>
    <template #header>
      <h2>Create your profile</h2>
    </template>

    <UForm class="user-create-form" :state="form" :validate="validate" :disabled="submitting" @submit="submit">
      <UFormField label="Display name" name="displayName" required>
        <UInput v-model="form.displayName" class="profile-input" autocomplete="name" maxlength="80" />
      </UFormField>

      <UFormField label="Handle" name="handle" help="Use 3 to 30 lowercase letters, numbers or hyphens." required>
        <UInput v-model="form.handle" class="profile-input" autocomplete="username" maxlength="30" />
      </UFormField>

      <fieldset class="profile-consent">
        <legend>Terms and privacy</legend>
        <UCheckbox v-model="form.acceptedTerms">
          <template #label>
            I accept the <ULink class="consent-link" :to="termsUrl" target="_blank" rel="noopener noreferrer">Terms of Service</ULink>
            ({{ USER_CREATION_CONSENT.terms }}).
          </template>
        </UCheckbox>

        <UCheckbox v-model="form.acknowledgedPrivacy">
          <template #label>
            I acknowledge the <ULink class="consent-link" :to="privacyUrl" target="_blank" rel="noopener noreferrer">Privacy Policy</ULink>
            ({{ USER_CREATION_CONSENT.privacy }}).
          </template>
        </UCheckbox>
      </fieldset>

      <UAlert v-if="error" color="error" variant="subtle" :title="error" role="alert" />
      <UButton
        class="profile-submit"
        type="submit"
        label="Create profile"
        :loading="submitting"
        :disabled="!form.acceptedTerms || !form.acknowledgedPrivacy"
      />
    </UForm>
  </UCard>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'
import { USER_CREATION_CONSENT } from '../../../shared/utils/user-creation-consent'

defineProps<{ termsUrl: string; privacyUrl: string }>()
const emit = defineEmits<{ created: [user: InternalApi['/api/user/create']['post']] }>()

const session = useAuth()
const form = reactive({
  displayName: '',
  handle: '',
  acceptedTerms: false,
  acknowledgedPrivacy: false,
})
const submitting = ref(false)
const error = ref('')
let request: AbortController | undefined

function validate(state: typeof form) {
  const errors: { name: 'displayName' | 'handle'; message: string }[] = []
  const displayName = state.displayName.trim()
  if (!displayName || displayName.length > 80) {
    errors.push({ name: 'displayName', message: 'Enter a display name of up to 80 characters.' })
  }
  if (!/^[a-z0-9][a-z0-9-]{2,29}$/.test(state.handle)) {
    errors.push({
      name: 'handle',
      message: 'Use 3–30 lowercase letters, numbers or hyphens, starting with a letter or number.',
    })
  }
  return errors
}

watch(() => session?.user.value, () => request?.abort(), { flush: 'sync' })
onScopeDispose(() => request?.abort())

async function submit() {
  const user = session?.user.value
  if (!session?.ready.value || !user || submitting.value ||
    !form.acceptedTerms || !form.acknowledgedPrivacy) return

  const body = {
    display_name: form.displayName.trim(),
    handle: form.handle,
    terms_version: USER_CREATION_CONSENT.terms,
    privacy_version: USER_CREATION_CONSENT.privacy,
  }
  const controller = new AbortController()
  const { signal } = controller
  request = controller
  submitting.value = true
  error.value = ''

  try {
    const token = await user.getIdToken()
    if (signal.aborted) return

    const profile = await $fetch('/api/user/create', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body,
      retry: 0,
      signal,
    })
    if (!signal.aborted) emit('created', profile)
  } catch (cause) {
    if (signal.aborted) return

    const response = cause as { statusCode?: number; statusMessage?: string } | null
    error.value = response?.statusCode === 409 && response.statusMessage
      ? response.statusMessage
      : 'Could not create your profile. Please try again.'
  } finally {
    request = undefined
    submitting.value = false
  }
}
</script>

<style scoped>
.user-create-form {
  display: grid;
  gap: calc(var(--spacing) * 4);
  max-inline-size: 34rem;
}

.profile-input {
  inline-size: 100%;
}

.profile-consent {
  display: grid;
  gap: calc(var(--spacing) * 2);
}

.profile-consent legend {
  margin-block-end: calc(var(--spacing) * 2);
  color: var(--ui-text-highlighted);
  font-weight: var(--font-weight-medium);
}

.consent-link {
  color: var(--ui-text-highlighted);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.profile-submit {
  justify-self: start;
}
</style>
