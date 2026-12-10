// packages/core/fireux-core/entities/User/composables/useUser.ts
import { USER_CREATION_CONSENT } from '../shared/creation-consent'

export type UserCreationInput = {
  displayName: string
  handle: string
  acceptedTerms: boolean
  acknowledgedPrivacy: boolean
}

export function useUser() {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()

  const { data, status, error, refresh } = useFetch('/api/user/detail', {
    $fetch: $firebaseFetch,
    key: () => `user:detail:${uid.value ?? ''}`,
    server: false,
    serialize: false,
    enabled: () => !!uid.value,
    dedupe: 'defer',
  })

  const detailError = computed(() => uid.value ? error.value : undefined)
  const missingReason = computed(() =>
    (detailError.value?.data as { data?: { code?: string; creationAvailable?: boolean } } | undefined)?.data
  )
  const missing = computed(() => detailError.value?.statusCode === 404 && missingReason.value?.code === 'USER_PROFILE_NOT_FOUND')
  const canCreate = computed(() => missing.value && missingReason.value?.creationAvailable === true)
  const creating = ref(false)
  let request: AbortController | undefined

  function cancelPending() {
    request?.abort()
    request = undefined
    creating.value = false
  }

  watch(uid, cancelPending, { flush: 'sync' })
  onScopeDispose(cancelPending)

  async function create(input: UserCreationInput) {
    const account = uid.value
    if (!account || !canCreate.value || creating.value || !input.acceptedTerms || !input.acknowledgedPrivacy) return

    const operation = new AbortController()
    request = operation
    creating.value = true
    try {
      await $firebaseFetch('/api/user/create', {
        method: 'POST',
        body: {
          display_name: input.displayName.trim(),
          handle: input.handle,
          terms_version: USER_CREATION_CONSENT.terms,
          privacy_version: USER_CREATION_CONSENT.privacy,
        },
        signal: operation.signal,
      })
      if (!operation.signal.aborted && uid.value === account) {
        await refresh({ dedupe: 'cancel', signal: operation.signal })
      }
    } catch (cause) {
      if (!operation.signal.aborted && uid.value === account) throw cause
    } finally {
      if (request === operation) {
        request = undefined
        creating.value = false
      }
    }
  }

  return {
    create,
    creating,
    detail: {
      data: computed(() => {
        const current = data.value
        return uid.value && status.value === 'success' && current?.id === uid.value
          ? current
          : undefined
      }),
      status: computed(() => uid.value ? status.value : 'idle'),
      error: detailError,
      missing,
      canCreate,
    },
  }
}
