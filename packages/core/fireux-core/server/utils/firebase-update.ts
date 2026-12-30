// packages/core/fireux-core/server/utils/firebase-update.ts
import { GrpcStatus, type DocumentData, type DocumentReference, type UpdateData } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function updateEntityDocument(reference: DocumentReference, changes: UpdateData<DocumentData>) {
  try {
    await reference.update(changes)
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === GrpcStatus.NOT_FOUND) {
      throw createError({ statusCode: 404 })
    }
    throw error
  }
}
