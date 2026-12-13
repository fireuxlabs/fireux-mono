// packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/server/input.ts
import { createError } from 'h3'
import { isItemPrice } from 'fireux-core/item'
import { shiftBooks, type ShiftEntry } from '../shared/shift.model'

export function readShiftInput(input: unknown): ShiftEntry {
  const invalid = (statusMessage: string) =>
    createError({ statusCode: 400, statusMessage })
  if (!input || typeof input !== 'object' || Array.isArray(input))
    throw invalid('Provide an entry.')
  const row = input as ShiftEntry
  const { id, book, date, time, revision, state, quantity } = row
  if (
    !isFirestoreDocumentId(id) ||
    typeof book !== 'string' ||
    !Object.hasOwn(shiftBooks, book) ||
    !Number.isSafeInteger(revision) ||
    revision < 0
  )
    throw invalid('Invalid entry reference.')
  const spec = shiftBooks[book]
  if (!spec.states.includes(state)) throw invalid('Choose a valid status.')
  if (
    typeof date !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date ||
    typeof time !== 'string' ||
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)
  )
    throw invalid('Enter a valid date and time.')
  if (
    typeof row.subject !== 'string' ||
    !row.subject.trim() ||
    row.subject.length > 120 ||
    typeof row.detail !== 'string' ||
    !row.detail.trim() ||
    row.detail.length > 160 ||
    typeof row.notes !== 'string' ||
    row.notes.length > 1000
  )
    throw invalid('Check the entry fields.')

  const value = Number(quantity)
  if (
    typeof quantity !== 'string' ||
    quantity.length > 16 ||
    (spec.unit
      ? !/^-?\d+(?:\.\d+)?$/.test(quantity) || !Number.isFinite(value)
      : quantity !== '')
  )
    throw invalid('Check the quantity.')
  if (spec.unit && book !== 'safety' && value <= 0)
    throw invalid('Enter a positive amount.')
  if (book === 'bookings' && !Number.isSafeInteger(value))
    throw invalid('Enter a whole number of covers.')
  if (
    book === 'finance' &&
    (!isItemPrice(value) || !Number.isSafeInteger(Math.round(value * 100)))
  ) {
    throw invalid('Use up to two decimal places.')
  }
  if (book === 'safety' && state === 'Resolved' && !row.notes.trim())
    throw invalid('Record the corrective action.')
  return {
    id,
    book,
    date,
    time,
    revision,
    state,
    quantity,
    subject: row.subject.trim(),
    detail: row.detail.trim(),
    notes: row.notes.trim(),
  }
}
