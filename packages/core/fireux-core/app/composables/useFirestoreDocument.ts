// packages/core/fireux-core/app/composables/useFirestoreDocument.ts
import { doc, onSnapshot } from 'firebase/firestore'
import type { MaybeRefOrGetter } from 'vue'

export function useFirestoreDocument<T>(
  collection: string,
  source: MaybeRefOrGetter<string | undefined>,
  project: (id: string, fields: Record<string, unknown>) => T | undefined,
) {
  const { $firestore, $firebaseReads } = useNuxtApp()
  const data = shallowRef<T>()
  const status = ref<'idle' | 'pending' | 'success' | 'error'>('idle')

  watchSyncEffect(cleanup => {
    data.value = undefined
    status.value = 'idle'
    const id = toValue(source)
    if (!$firebaseReads?.user.value || !isFirestoreDocumentId(id)) return
    const fail = () => { data.value = undefined; status.value = 'error' }
    if (!$firestore) return fail()
    status.value = 'pending'
    const ref = doc($firestore, collection, id)
    cleanup(onSnapshot(ref, { includeMetadataChanges: true }, snapshot => {
      if (snapshot.metadata.fromCache) return
      const fields = snapshot.data()
      const value = fields && project(snapshot.id, fields)
      if (value === undefined) return fail()
      data.value = value
      status.value = 'success'
    }, fail))
  })

  return { data, status }
}
