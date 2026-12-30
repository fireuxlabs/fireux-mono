// packages/core/fireux-core/entities/AppUser/server/read.ts
import { createHmac, randomBytes } from 'node:crypto'
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { isFirestoreDocumentId } from '../../../shared/utils/firestore-document-id'
import { createEntityReader } from '../../../server/utils/firebase-read'
import { isEntityType, readActiveApp } from '../../App/server/read'
import type { AppUserRead } from '../shared/app-user.model'

// Keep document IDs private and labels stable for this server process.
const labelKey = randomBytes(32)

function toAppUserRead(doc: DocumentSnapshot): AppUserRead {
  return {
    id: createHmac('sha256', labelKey).update(doc.ref.path).digest('hex').slice(0, 12),
  }
}

export async function readAppUserCollection(db: Firestore, appId: string): Promise<AppUserRead[]> {
  return createEntityReader(`apps/${appId}/users`, [], toAppUserRead).readCollection(db)
}

export async function readAppUser(app: DocumentReference, uid: string, transaction?: Transaction) {
  const membership = app.collection('users').doc(uid)
  const snapshot = transaction ? await transaction.get(membership) : await membership.get()

  return snapshot.exists ? snapshot : undefined
}

type EntityReference = { type: string; id: string }

function isEntityReference(value: unknown): value is EntityReference {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== 2) return false
  const { type, id } = value as Record<string, unknown>
  return isEntityType(type) && isFirestoreDocumentId(id)
}

export async function readAppParticipation(event: H3Event, uid: string, transaction?: Transaction) {
  const snapshot = await readActiveApp(event, transaction)
  const app = snapshot.ref
  const member = await readAppUser(app, uid, transaction)
  const stored: unknown = member?.get('myWorkspaces')
  const refs = stored === undefined ? [] : stored
  if (!Array.isArray(refs) || !refs.every(isEntityReference)) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid Workspace references' })
  }
  return { app, member, refs, isGlobal: snapshot.get('role') === 'global' }
}
