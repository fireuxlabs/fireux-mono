// packages/extensions/fireux-tasks/entities/Task/composables/useTask.ts
import type { MaybeRefOrGetter } from 'vue'
import { collection, doc, onSnapshot } from 'firebase/firestore'
import { toTaskRead } from '../shared/read'
import type { TaskCreate, TaskParent, TaskRead, TaskUpdate } from '../shared/task.model'

type TaskResult<T> = { data: Readonly<Ref<T | undefined>>; error: Readonly<Ref<unknown>>; refresh: () => Promise<unknown> }

export function useTask(parent: TaskParent) {
  const { $firebaseFetch, $firebaseReads, $firestore } = useNuxtApp()
  const path = () => `/api/workspace/${parent.type}/${encodeURIComponent(parent.id)}/tasks` as const
  const taskPath = (id: string) => `${path()}/${encodeURIComponent(id)}` as const

  const { app } = useAppConfig()
  const { workspace, entityId, refresh } = useWorkspace()
  function read(): TaskResult<TaskRead[]>
  function read(id: MaybeRefOrGetter<string | undefined>): TaskResult<TaskRead>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]): TaskResult<TaskRead | TaskRead[]> {
    const id = computed(() => toValue(args[0]))
    const data = shallowRef<TaskRead | TaskRead[]>()
    const error = ref(false)
    watchSyncEffect(cleanup => {
      data.value = undefined
      error.value = false
      if (!$firebaseReads?.user.value || workspace.value !== parent.type || entityId.value !== parent.id) return
      const fail = () => { data.value = undefined; error.value = true }
      if (!$firestore || app.workspace !== parent.type || !isFirestoreDocumentId(parent.id) ||
        (args.length && !isFirestoreDocumentId(id.value))) return fail()
      const tasks = collection($firestore, app.workspaceCollection, parent.id, 'tasks')
      const options = { includeMetadataChanges: true }
      if (id.value) {
        cleanup(onSnapshot(doc(tasks, id.value), options, snap => {
          if (snap.metadata.fromCache) return
          data.value = toTaskRead(snap)
          error.value = !data.value
        }, fail))
      } else {
        cleanup(onSnapshot(tasks, options, snap => {
          if (!snap.metadata.fromCache) data.value = snap.docs.map(toTaskRead).filter(task => task !== undefined)
        }, fail))
      }
    })
    return { data, error, refresh }
  }

  async function create(input: TaskCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(parent.id)) throw createError({ statusCode: 404 })
    return $firebaseFetch(path(), { method: 'POST', body: input, signal })
  }

  async function update(id: string, changes: TaskUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(parent.id) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(taskPath(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Task response.')
    return saved
  }

  async function remove(id: string, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(parent.id) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    await $firebaseFetch(taskPath(id), { method: 'DELETE', signal })
  }

  return { read, create, update, delete: remove }
}
