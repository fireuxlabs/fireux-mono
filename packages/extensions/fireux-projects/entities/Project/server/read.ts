import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import type { Project } from './project.model'

function toProjectResponse(snapshot: DocumentSnapshot, uid: string) {
  const project = snapshot.data() as Partial<Project> | undefined
  if (project?.owner_id !== uid || typeof project.name !== 'string' || !project.name.trim() || typeof project.description !== 'string') {
    return null
  }

  return {
    id: snapshot.id,
    name: project.name,
    description: project.description,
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
