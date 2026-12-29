// projects/fireux/go-qr/server/api/tools/doc/availability.get.ts
import { defineEventHandler, getQuery } from 'h3'
import { goQrDocRef, normalizeGoQrDocSlug, validateGoQrDocSlug } from '../../../utils/goQrDocs'

export default defineEventHandler(async (event) => {
  const id = normalizeGoQrDocSlug(getQuery(event).id)
  const { isValid, message } = validateGoQrDocSlug(id)
  const taken = isValid && (await goQrDocRef(event, id).get()).exists

  return {
    id,
    is_valid: isValid,
    taken,
    available: isValid && !taken,
    message: taken ? 'This doc path is already taken.' : message,
  }
})
