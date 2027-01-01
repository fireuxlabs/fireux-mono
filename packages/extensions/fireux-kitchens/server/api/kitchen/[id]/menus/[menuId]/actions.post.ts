// packages/extensions/fireux-kitchens/server/api/kitchen/[id]/menus/[menuId]/actions.post.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { manageMenu } from '../../../../../../entities/Menu/server/manage'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  const menuId = getRouterParam(event, 'menuId', { decode: true })
  if (!isFirestoreDocumentId(id) || !isFirestoreDocumentId(menuId)) throw createError({ statusCode: 404 })
  const input = await readBody<unknown>(event)
  const db = useFirestoreServer(event)
  const kitchen = db.collection('kitchens').doc(id)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'kitchen' && ref.id === id)) throw createError({ statusCode: 404 })
    const menu = await manageMenu(kitchen, transaction, menuId, input)
    return { id: menu.id }
  }, { maxAttempts: 1 })
})
