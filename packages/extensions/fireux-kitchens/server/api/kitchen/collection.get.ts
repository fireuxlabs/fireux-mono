// packages/extensions/fireux-kitchens/server/api/kitchen/collection.get.ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readKitchenCollection, readKitchenDetail } from '../../kitchen/read'
import { readMiseboxKitchenIds, readMiseboxKitchens } from '../../kitchen/misebox-inspection'
import { getDesignatedKitchenId } from '../../kitchen/read-scope'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  const designatedId = getDesignatedKitchenId(event)
  const kitchenIds = await readMiseboxKitchenIds(event, db, uid)
  if (kitchenIds !== null) {
    const ids = designatedId === null ? kitchenIds : kitchenIds.filter(id => id === designatedId)
    return readMiseboxKitchens(db, ids)
  }

  if (designatedId === null) return readKitchenCollection(db, uid)

  const kitchen = await readKitchenDetail(db, uid, designatedId)
  return kitchen ? [kitchen] : []
})
