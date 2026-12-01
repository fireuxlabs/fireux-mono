import { createError, defineEventHandler, readBody, setResponseHeader } from 'h3'
import { isKitchenDevelopmentWriteTarget } from '../../../kitchen/development-write'
import { requireKitchenRead } from '../../../kitchen/require-read'
import { updateKitchen } from '../../../kitchen/update'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  if (!isKitchenDevelopmentWriteTarget(event)) {
    throw createError({ statusCode: 503, statusMessage: 'Kitchen editing requires the Misebox development emulator' })
  }

  const { kitchen, db, uid } = await requireKitchenRead(event)
  return updateKitchen(db, uid, kitchen.id, await readBody(event))
})
