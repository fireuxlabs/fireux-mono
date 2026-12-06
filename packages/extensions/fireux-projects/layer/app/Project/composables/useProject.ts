// packages/extensions/fireux-projects/layer/app/Project/composables/useProject.ts
export type ProjectCreationInput = { name: string; description?: string }

export function useProject(): ReturnType<typeof useProjectCollection>
export function useProject(selection: { id?: string }): ReturnType<typeof useProjectDetail>
export function useProject(selection?: { id?: string }) {
  return selection ? useProjectDetail(selection.id) : useProjectCollection()
}

function useProjectDetail(id?: string) {
  return useAuthRead(id ? `/api/project/${encodeURIComponent(id)}/detail` : undefined)
}

function useProjectCollection() {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const account = computed(() => session?.ready.value ? session.user.value : null)
  const accountId = computed(() => account.value?.uid)
  const read = useAuthRead('/api/project/collection')
  const creating = ref(false)
  let request: AbortController | undefined

  function cancelCreation() {
    request?.abort()
  }

  watch(account, cancelCreation, { flush: 'sync' })
  onScopeDispose(cancelCreation)

  async function create(input: ProjectCreationInput) {
    const user = account.value
    if (!user || creating.value) return false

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
      if (signal.aborted) return false

      const projects = read.data.value
      if (projects) {
        read.clear()
        read.data.value = [...projects.filter(({ id }) => id !== project.id), project]
        read.status.value = 'success'
      } else {
        await read.refresh({ dedupe: 'cancel', signal })
      }
      return !signal.aborted
    } catch (error) {
      if (!signal.aborted) throw error
      return false
    } finally {
      request = undefined
      creating.value = false
    }
  }

  return { read, accountId, create, creating, cancelCreation }
}
