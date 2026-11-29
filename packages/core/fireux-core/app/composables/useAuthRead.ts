import type { InternalApi, TypedInternalResponse } from 'nitropack/types'
import type { FetchError } from 'ofetch'

type ApiPath = Extract<keyof InternalApi, `/api/${string}`>
type GetPath = {
  [Path in ApiPath]: InternalApi[Path] extends { get: unknown } ? Path : never
}[ApiPath]
type GetEndpoint<Path = GetPath> =
  Path extends `${infer Prefix}/:${string}/${infer Rest}`
    ? `${Prefix}/${string}/${GetEndpoint<Rest>}`
    : Path

/** Keep a protected browser read scoped to the current Firebase identity. */
export function useAuthRead<Path extends GetEndpoint>(endpoint: Path) {
  const session = useAuth()
  const sourceKey = `auth-read:${endpoint}`
  const captureSource = useDataSource(sourceKey)
  const source = captureSource ? useState<string | null>(sourceKey) : undefined
  const data = shallowRef<TypedInternalResponse<Path, unknown, 'get'>>()
  const error = shallowRef<FetchError<{ data?: Record<string, unknown> }>>()

  watch(
    () => session?.ready.value ? session.user.value : null,
    async (user, _, onCleanup) => {
      data.value = undefined
      error.value = undefined
      if (source) source.value = null
      if (!user) return

      const controller = new AbortController()
      const { signal } = controller
      onCleanup(() => controller.abort())
      try {
        const token = await user.getIdToken()
        if (signal.aborted) return
        const result = await $fetch(endpoint, {
          headers: { Authorization: `Bearer ${token}` },
          retry: 0,
          signal,
          onResponse: captureSource
            ? (context) => {
                if (!signal.aborted) captureSource(context)
              }
            : undefined,
        })
        if (!signal.aborted) data.value = result
      } catch (cause) {
        if (!signal.aborted) error.value = cause as FetchError<{ data?: Record<string, unknown> }>
      }
    },
    { immediate: true, flush: 'sync' }
  )

  return { data, error }
}
