import type { Firestore } from 'firebase-admin/firestore'
import { toEcosystemResponse } from 'fireux-core/server/ecosystem-response'

export async function readProjectEcosystems(db: Firestore, projectId: string) {
  const { docs } = await db.collection('ecosystems').where('project_id', '==', projectId).get()

  return docs.flatMap((snapshot) => {
    const ecosystem = toEcosystemResponse(snapshot.id, snapshot.data())
    return ecosystem ? [ecosystem] : []
  })
}
