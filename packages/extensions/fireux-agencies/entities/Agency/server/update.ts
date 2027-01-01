// packages/extensions/fireux-agencies/entities/Agency/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { identityPatch } from 'fireux-workspace/server/identity'
import { agencyIdentityFields, type AgencyRead, type AgencyUpdate } from '../shared/agency.model'
import { toAgencyRead } from './read'

export async function updateAgency(db: Firestore, transaction: Transaction, id: string, input: AgencyUpdate): Promise<AgencyRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Agency ID' })
  const reference = db.collection('agencies').doc(id)
  const doc = await transaction.get(reference)
  const current = toAgencyRead(doc)
  if (!current) throw createError({ statusCode: 404 })
  const { changes, patch } = identityPatch(input, agencyIdentityFields, doc)
  transaction.update(reference, patch)
  return { ...current, ...changes }
}
