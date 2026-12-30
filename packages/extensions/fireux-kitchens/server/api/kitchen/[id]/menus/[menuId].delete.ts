// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId].delete.ts
import { createError, defineEventHandler, getRouterParam, sendNoContent, setResponseHeader } from 'h3'
import { prepareEntityDetachment } from 'fireux-core/server/app-user/delete'
import { deleteMenu } from '../../../../../entities/Menu/server/delete'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(id) || !isFirestoreDocumentId(menuId)) throw createError({ statusCode: 404 })
  const db = useFirestoreServer(event)
  const kitchen = db.collection('kitchens').doc(id)

  await db.runTransaction(async transaction => {
    // Check sole participation only. The Kitchen stays attached.
    await prepareEntityDetachment(event, uid, 'kitchen', id, transaction)
    await deleteMenu(kitchen, transaction, menuId)
  })
  return sendNoContent(event)
})
