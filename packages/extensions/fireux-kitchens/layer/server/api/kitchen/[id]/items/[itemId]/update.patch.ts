import { defineEventHandler, readBody, setResponseHeader } from 'h3'
import { requireItemWrite, updateItem } from '../../../../../item/write'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { reference, uid } = await requireItemWrite(event)
  const id = requireDocumentId(event, 'Invalid Item ID', 'itemId')
  return updateItem(reference, uid, id, await readBody(event))
})
