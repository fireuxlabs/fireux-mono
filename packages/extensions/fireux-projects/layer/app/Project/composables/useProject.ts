// packages/extensions/fireux-projects/layer/app/Project/composables/useProject.ts
export type ProjectCreationInput = { name: string; description?: string }

export function useProject(): ReturnType<typeof useProjectCollection>
export function useProject(selection: { id?: string }): ReturnType<typeof useProjectDetail>
export function useProject(selection?: { id?: string }) {
  return selection ? useProjectDetail(selection.id) : useProjectCollection()
}

function useProjectDetail(id?: string) {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const path = `/api/project/${encodeURIComponent(id ?? '')}/detail` as const
  return useFetch(path, {
    $fetch: $firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(id && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
}

function useProjectCollection() {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const accountId = computed(() => uid === session?.accountId.value ? uid : undefined)
  const path = '/api/project/collection'
  const read = useFetch(path, {
    $fetch: $firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(accountId.value),
    watch: false,
    dedupe: 'defer',
  })
  const creating = ref(false)
  let request: AbortController | undefined

  function cancelCreation() {
    request?.abort()
  }

  onScopeDispose(cancelCreation)

  async function create(input: ProjectCreationInput) {
    if (!accountId.value || creating.value) return false

    const body = { name: input.name.trim(), description: input.description?.trim() }
    request = new AbortController()
    const { signal } = request
    creating.value = true

    try {
      const project = await $firebaseFetch('/api/project/create', {
        method: 'POST',
        body,
        retry: 0,
        signal,
      })
      if (signal.aborted || !accountId.value) return false

      const projects = read.data.value
      if (projects) {
        read.clear()
        read.data.value = [...projects.filter(({ id }) => id !== project.id), project]
        read.status.value = 'success'
      } else {
        await read.refresh({ dedupe: 'cancel', signal })
      }
      return !signal.aborted && Boolean(accountId.value)
    } catch (error) {
      if (!signal.aborted && accountId.value) throw error
      return false
    } finally {
      request = undefined
      creating.value = false
    }
  }

  return { read, accountId, create, creating, cancelCreation }
}
