// packages/extensions/fireux-team/entities/TeamMember/composables/useTeamMember.ts
import { collection, doc, onSnapshot } from 'firebase/firestore'
import type { EntityReference } from 'fireux-core/app-user'
import { toTeamMemberRead } from '../shared/read'
import type { TeamMemberCreate, TeamMemberRead, TeamMemberUpdate } from '../shared/team-member.model'

type Result<T> = { data: Readonly<Ref<T | undefined>>; error: Readonly<Ref<string>>; refresh: () => Promise<unknown> }

export function useTeamMember(parent: EntityReference) {
  const { $firebaseFetch, $firebaseReads, $firestore } = useNuxtApp()
  const { app } = useAppConfig()
  const { workspace, entityId, refresh } = useWorkspace()
  const path = `/api/workspace/${parent.type}/${encodeURIComponent(parent.id)}/team-members` as const

  function read(): Result<TeamMemberRead[]>
  function read(id: string): Result<TeamMemberRead>
  function read(id?: string): Result<TeamMemberRead | TeamMemberRead[]> {
    const data = shallowRef<TeamMemberRead | TeamMemberRead[]>()
    const error = ref('')
    watchSyncEffect(cleanup => {
      data.value = undefined
      error.value = ''
      if (!$firebaseReads?.user.value || workspace.value !== parent.type || entityId.value !== parent.id) return
      function fail(cause?: { code: string }) {
        data.value = undefined
        error.value = cause?.code === 'permission-denied' ? 'Team access is unavailable in this workspace.' : 'Could not load the team.'
      }
      if (!$firestore || app.workspace !== parent.type || !isFirestoreDocumentId(parent.id) ||
        (id !== undefined && !isFirestoreDocumentId(id))) return fail()
      const team = collection($firestore, app.workspaceCollection, parent.id, 'team-members')
      const options = { includeMetadataChanges: true }
      if (id !== undefined) {
        cleanup(onSnapshot(doc(team, id), options, snapshot => {
          if (snapshot.metadata.fromCache) return
          data.value = toTeamMemberRead(snapshot.id, snapshot.data())
          error.value = data.value ? '' : 'Team member unavailable.'
        }, fail))
      } else {
        cleanup(onSnapshot(team, options, snapshot => {
          if (snapshot.metadata.fromCache) return
          data.value = snapshot.docs.map(row => toTeamMemberRead(row.id, row.data()))
            .filter(member => member !== undefined).sort((a, b) => a.name.localeCompare(b.name))
        }, fail))
      }
    })
    return { data, error, refresh }
  }

  async function create(input: TeamMemberCreate, signal: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    return $firebaseFetch(path, { method: 'POST', body: input, signal })
  }

  async function update(id: string, changes: TeamMemberUpdate, signal: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    await $firebaseFetch(`${path}/${encodeURIComponent(id)}`, { method: 'PATCH', body: changes, signal })
  }

  return { read, create, update }
}
