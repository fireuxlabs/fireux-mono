// packages/core/fireux-core/entities/User/server/read.ts
import { createHmac, randomBytes } from 'node:crypto'
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import { createEntityReader } from '../../../server/utils/firebase-read'
import type { UserRead } from '../shared/user.model'

// Keep document IDs private and labels stable for this server process.
const labelKey = randomBytes(32)

function toUserRead(doc: DocumentSnapshot): UserRead {
  return {
    id: createHmac('sha256', labelKey).update(doc.ref.path).digest('hex').slice(0, 12),
  }
}

export const {
  readCollection: readUserCollection,
} = createEntityReader('users', [], toUserRead)
