// packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readKitchenSettings } from '../../../server/parked'
import { readShiftInput } from './input'

export async function saveShiftEntry(
  kitchenRef: DocumentReference, transaction: Transaction,
  input: unknown
) {
  const entry = readShiftInput(input)
  const { reference: kitchen, kitchen: venue } = await readKitchenSettings(kitchenRef, transaction)
  const ref = kitchen.collection('shift-entries').doc(entry.id)
  if (entry.book === 'finance' && !venue.identity.currency) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Set the Kitchen currency in Settings first.',
    })
  }
  const current = await transaction.get(ref)
  if (
    current.exists
      ? current.get('revision') !== entry.revision ||
        current.get('book') !== entry.book
      : entry.revision !== 0
  ) {
    throw createError({
      statusCode: 409,
      statusMessage: 'This entry changed. Refresh before editing again.',
    })
  }
  if (
    current.exists &&
    entry.book === 'safety' &&
    ['date', 'time', 'subject', 'quantity', 'detail'].some(
      (field) => current.get(field) !== entry[field as keyof typeof entry]
    )
  ) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Void this reading and log a correction separately.',
    })
  }
  const { id, ...fields } = entry
  fields.revision++
  if (current.exists) transaction.update(ref, fields)
  else transaction.create(ref, fields)
  return { id, ...fields }
}
