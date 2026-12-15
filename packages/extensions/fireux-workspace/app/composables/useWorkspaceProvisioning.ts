// packages/extensions/fireux-workspace/app/composables/useWorkspaceProvisioning.ts
import { shallowRef, watch } from 'vue'
import type { provideWorkspace } from './useWorkspace'

export function useWorkspaceProvisioning(
  { appUserDetail }: ReturnType<typeof provideWorkspace>,
  provision: (signal: AbortSignal) => Promise<unknown>,
) {
  const provisioningError = shallowRef<unknown>()

  if (import.meta.client) {
    watch(appUserDetail.data, async (member, _, onCleanup) => {
      provisioningError.value = undefined
      if (!member || member.myWorkspaces.length) return

      const request = new AbortController()
      onCleanup(() => request.abort())
      try {
        await provision(request.signal)
        if (!request.signal.aborted) await appUserDetail.refresh()
      } catch (cause) {
        if (!request.signal.aborted) provisioningError.value = cause
      }
    }, { immediate: true, flush: 'sync' })
  }

  return provisioningError
}
