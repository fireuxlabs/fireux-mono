// packages/core/fireux-core/entities/AppUser/server/delete.ts
import type { Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { readAppParticipation } from './read'

export async function prepareEntityDetachment(
  event: H3Event, uid: string, type: string, id: string, transaction: Transaction,
) {
  const { app, member, refs } = await readAppParticipation(event, uid, transaction)
  const myWorkspaces = refs.filter(ref => ref.type !== type || ref.id !== id)
  if (!member || myWorkspaces.length === refs.length) throw createError({ statusCode: 404 })
  if (refs.length - myWorkspaces.length !== 1) throw createError({ statusCode: 409 })

  const participants = await transaction.get(app.firestore.collectionGroup('users')
    .where('myWorkspaces', 'array-contains', { type, id }).select().limit(2))
  if (participants.size !== 1 || !participants.docs[0]?.ref.isEqual(member.ref)) {
    throw createError({ statusCode: 409 })
  }
  return () => transaction.update(member.ref, { myWorkspaces })
}
