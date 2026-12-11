// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const workspace = useWorkspace()
  const kitchenId = computed(() => {
    const membership = workspace.appUser.detail.data.value
    if (membership?.primaryWorkspace?.type === 'kitchen') return membership.primaryWorkspace.id
    return membership?.myWorkspaces.find(reference => reference.type === 'kitchen')?.id
  })

  return {
    ...workspace,
    kitchenId,
    detail() {
      const detail = useKitchen(kitchenId).detail
      const creationError = shallowRef<unknown>()
      const { $firebaseFetch } = useNuxtApp()
      let creation: AbortController | undefined

      function cancelCreation() {
        creation?.abort()
        creation = undefined
        creationError.value = undefined
      }

      if (import.meta.client) {
        watch(workspace.auth.uid, cancelCreation, { flush: 'sync' })
        onScopeDispose(cancelCreation)
        watch(workspace.appUser.detail.data, async (membership) => {
          if (!membership || membership.myWorkspaces.length || creation) return

          creationError.value = undefined
          const request = new AbortController()
          creation = request
          try {
            await $firebaseFetch('/api/kitchen/workspace', { method: 'POST', signal: request.signal })
            if (!request.signal.aborted) {
              await workspace.appUser.detail.refresh({ signal: request.signal })
            }
          } catch (cause) {
            if (!request.signal.aborted) creationError.value = cause
          } finally {
            if (creation === request) creation = undefined
          }
        }, { immediate: true })
      }

      return {
        ...detail,
        error: computed(() => creationError.value ?? workspace.appUser.detail.error.value ?? detail.error.value),
      }
    },
  }
}
