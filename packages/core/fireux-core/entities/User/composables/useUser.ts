// packages/core/fireux-core/entities/User/composables/useUser.ts
import { USER_CREATION_CONSENT } from '../shared/creation-consent'

export type UserCreationInput = {
  displayName: string
  handle: string
  acceptedTerms: boolean
  acknowledgedPrivacy: boolean
}

export function useUser() {
  const $firebaseFetch = useNuxtApp().$firebaseFetch as typeof $fetch | undefined
  const session = useAuth()
  const account = computed(() => session?.ready.value ? session.user.value : null)
  const accountId = computed(() => account.value?.uid)
  const read = useAuthRead('/api/user/detail')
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

  watch(account, cancelCreation, { flush: 'sync' })
  onScopeDispose(cancelCreation)

  async function create(input: UserCreationInput) {
    const user = account.value
    if (!user || creating.value || !input.acceptedTerms || !input.acknowledgedPrivacy) return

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
      const headers = $firebaseFetch ? undefined : { Authorization: `Bearer ${await user.getIdToken()}` }
      if (signal.aborted) return

      const profile = await ($firebaseFetch ?? $fetch)('/api/user/create', {
        method: 'POST',
        headers,
        body,
        retry: 0,
        signal,
      })
      if (signal.aborted) return
      if (profile.id !== user.uid) throw new Error('Unexpected User profile identity')

      read.clear()
      read.data.value = profile
      read.status.value = 'success'
    } catch (error) {
      if (!signal.aborted) throw error
    } finally {
      request = undefined
      creating.value = false
    }
  }

  return { data: read.data, error: read.error, accountId, missing, canCreate, create, creating, cancelCreation }
}
