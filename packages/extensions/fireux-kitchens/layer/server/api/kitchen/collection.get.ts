import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readKitchenCollection, readKitchenDetail, readMiseboxKitchenIds, readMiseboxKitchens } from '../../kitchen/read'
import { getDesignatedKitchenId } from '../../kitchen/read-scope'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, db, signInProvider } = await requireFirebaseUser(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  const designatedId = getDesignatedKitchenId(event)
  const kitchenIds = await readMiseboxKitchenIds(event, db, uid)
  if (kitchenIds !== null) {
    return readMiseboxKitchens(db, designatedId === null ? kitchenIds : kitchenIds.filter(id => id === designatedId))
  }
  if (designatedId === null) return readKitchenCollection(db, uid)

  const kitchen = await readKitchenDetail(db, uid, designatedId)
  return kitchen ? [kitchen] : []
})
