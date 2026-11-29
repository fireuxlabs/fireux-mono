import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import type { ProjectDocument } from './project.model'

function toProjectResponse(snapshot: DocumentSnapshot, uid: string) {
  const project = snapshot.data() as Partial<ProjectDocument> | undefined
  if (project?.owner_id !== uid || typeof project.name !== 'string' || !project.name.trim()) {
    return null
  }

  return {
    id: snapshot.id,
    name: project.name,
    ...(typeof project.description === 'string' && { description: project.description }),
  }
}

export async function readProjectCollection(db: Firestore, uid: string) {
  const { docs } = await db.collection('projects').where('owner_id', '==', uid).get()
  return docs.flatMap((snapshot) => {
    const project = toProjectResponse(snapshot, uid)
    return project ? [project] : []
  })
}

export async function readProjectDetail(db: Firestore, uid: string, id: string) {
  return toProjectResponse(await db.collection('projects').doc(id).get(), uid)
}
