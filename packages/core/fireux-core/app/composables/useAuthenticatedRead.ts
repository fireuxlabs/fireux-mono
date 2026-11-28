type AuthenticatedReadOptions = {
  headers: { Authorization: string }
  retry: 0
  signal: AbortSignal
  onResponse?: ReturnType<typeof useDataSourceDiagnostics>
}

/** Keep a protected browser read scoped to the current Firebase identity. */
export function useAuthenticatedRead<T>(
  sourceKey: string,
  read: (options: AuthenticatedReadOptions) => Promise<T>
) {
  const session = useFirebaseAuth()
  const captureSource = useDataSourceDiagnostics(sourceKey)
  const source = captureSource ? useState<string | null>(sourceKey) : undefined
  const data = shallowRef<T | null>()
  const failed = ref(false)

  watch(
    () => session?.ready.value ? session.user.value : null,
    async (user, _, onCleanup) => {
      data.value = undefined
      failed.value = false
      if (source) source.value = null
      if (!session || !user) return

      const controller = new AbortController()
      const { signal } = controller
      onCleanup(() => controller.abort())
      try {
        const token = await session.getIdToken()
        if (signal.aborted) return
        const result = await read({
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
        if (signal.aborted) return
        if ((cause as { statusCode?: number } | null)?.statusCode === 404)
          data.value = null
        else failed.value = true
      }
    },
    { immediate: true, flush: 'sync' }
  )

  return { data, failed }
}
