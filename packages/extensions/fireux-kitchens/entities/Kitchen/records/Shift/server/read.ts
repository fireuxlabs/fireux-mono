// packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/server/read.ts
import type { DocumentReference } from 'firebase-admin/firestore'
import { readShiftInput } from './input'

export async function readShiftEntries(kitchen: DocumentReference) {
  const entries = await kitchen
    .collection('shift-entries')
    .orderBy('date', 'desc')
    .get()
  return entries.docs.map((doc) =>
    readShiftInput({ ...doc.data(), id: doc.id })
  )
}
