// packages/core/fireux-core/entities/User/server/read.ts
import { createHmac, randomBytes } from 'node:crypto'
import type { Firestore } from 'firebase-admin/firestore'
import type { UserRead } from '../shared/user.model'

// Keep document IDs private and labels stable for this server process.
const labelKey = randomBytes(32)

export async function readUserCollection(db: Firestore): Promise<UserRead[]> {
  const { docs } = await db.collection('users').select().get()
  return docs.map(doc => ({
    id: createHmac('sha256', labelKey).update(doc.ref.path).digest('hex').slice(0, 12),
  }))
}
