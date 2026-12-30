// packages/core/fireux-core/entities/AppUser/server/create.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { readAppParticipation } from './read'

export function createAppUser(
  transaction: Transaction,
  app: DocumentReference,
  uid: string,
  fields: Record<string, unknown>,
) {
  transaction.create(app.collection('users').doc(uid), fields)
}

export async function prepareEntityAttachment(
  event: H3Event, uid: string, type: string, transaction: Transaction,
) {
  const { app, member, refs, isGlobal } = await readAppParticipation(event, uid, transaction)
  if (!isGlobal) throw createError({ statusCode: 403 })

  function attach(id: string) {
    const myWorkspaces = [...refs, { type, id }]
    if (member) transaction.update(member.ref, { myWorkspaces })
    else createAppUser(transaction, app, uid, { myWorkspaces })
  }

  return {
    initial: refs.some(ref => ref.type === type) ? undefined : attach,
    additional: member ? attach : undefined,
  }
}
