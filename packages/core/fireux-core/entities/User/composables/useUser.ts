// packages/core/fireux-core/entities/User/composables/useUser.ts
import { USER_CREATION_CONSENT } from '../shared/creation-consent'

export type UserCreationInput = {
  displayName: string
  handle: string
  acceptedTerms: boolean
  acknowledgedPrivacy: boolean
}

export function useUser() {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const accountId = computed(() => session?.accountId.value)
  const uid = accountId.value
  const path = '/api/user/detail'
  const read = useFetch(path, {
    $fetch: $firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(uid && uid === accountId.value),
    watch: false,
    dedupe: 'defer',
  })
  const errorDetails = computed(() =>
    (read.error.value?.data as { data?: { code?: string; creationAvailable?: boolean } } | undefined)?.data
  )
  const missing = computed(() =>
    read.error.value?.statusCode === 404 && errorDetails.value?.code === 'USER_PROFILE_NOT_FOUND'
  )
  const canCreate = computed(() => missing.value && errorDetails.value?.creationAvailable === true)

  const creating = ref(false)
  let request: AbortController | undefined

  function cancelCreation() {
    request?.abort()
  }

  onScopeDispose(cancelCreation)

  async function create(input: UserCreationInput) {
    if (!uid || uid !== accountId.value || creating.value || !input.acceptedTerms || !input.acknowledgedPrivacy) return

    const body = {
      display_name: input.displayName.trim(),
      handle: input.handle,
      terms_version: USER_CREATION_CONSENT.terms,
      privacy_version: USER_CREATION_CONSENT.privacy,
    }
    request = new AbortController()
    const { signal } = request
    creating.value = true

    try {
      const profile = await $firebaseFetch('/api/user/create', {
        method: 'POST',
        body,
        retry: 0,
        signal,
      })
      if (signal.aborted || uid !== accountId.value) return
      if (profile.id !== uid) throw new Error('Unexpected User profile identity')

      read.clear()
      read.data.value = profile
      read.status.value = 'success'
    } catch (error) {
      if (!signal.aborted && uid === accountId.value) throw error
    } finally {
      request = undefined
      creating.value = false
    }
  }

  return { data: read.data, error: read.error, accountId, missing, canCreate, create, creating, cancelCreation }
}
