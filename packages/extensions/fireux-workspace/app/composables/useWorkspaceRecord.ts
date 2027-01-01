// packages/extensions/fireux-workspace/app/composables/useWorkspaceRecord.ts
import { doc, onSnapshot } from 'firebase/firestore'
import type { WorkspaceEntity } from '../../shared/entity'
import { readIdentity, type IdentityFields } from '../../shared/identity'

type RecordRead = WorkspaceEntity & { id: string }

export function useWorkspaceRecord(
  type: string, fields: IdentityFields, accepts?: (data: Record<string, unknown>) => boolean,
) {
  const { workspace, entityId, refresh } = useWorkspace()
  const { user } = useAuth()
  const { app } = useAppConfig()
  const id = computed(() => app.workspace === type && workspace.value === type ? entityId.value : undefined)
  const { $firestore } = useNuxtApp()
  const entity = shallowRef<RecordRead>()
  const status = ref('idle')
  watchSyncEffect(cleanup => {
    entity.value = undefined
    status.value = 'idle'
    if (!user.value || !isFirestoreDocumentId(id.value)) return
    const fail = () => { entity.value = undefined; status.value = 'error' }
    if (!$firestore) return fail()
    status.value = 'pending'
    const record = doc($firestore, app.workspaceCollection, id.value)
    cleanup(onSnapshot(record, { includeMetadataChanges: true }, snap => {
      if (snap.metadata.fromCache) return
      const data = snap.data()
      if (!data || (accepts && !accepts(data)) || typeof data.name !== 'string' ||
        !data.name.trim() || typeof data.description !== 'string') return fail()
      entity.value = { id: snap.id, name: data.name, description: data.description, identity: readIdentity(data.identity, fields) }
      status.value = 'success'
    }, fail))
  })
  return { entity, status, refresh }
}
