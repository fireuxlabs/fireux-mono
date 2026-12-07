// packages/extensions/fireux-kitchens/server/api/kitchen/collection.get.ts
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import { readKitchenCollection, readKitchenDetail } from '../../kitchen/read'
import { readLegacyMiseboxKitchenIds, readLegacyMiseboxKitchens } from '../../kitchen/legacy-misebox-kitchens'
import { getDesignatedKitchenId } from '../../kitchen/read-scope'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid, signInProvider } = await requireFirebaseUser(event)
  const db = useFirestoreServer(event)
  if (signInProvider === 'anonymous') {
    throw createError({ statusCode: 403, statusMessage: 'Sign in with a FireUX account' })
  }

  const designatedId = getDesignatedKitchenId(event)
  if (designatedId !== null) {
    const kitchen = await readKitchenDetail(db, uid, designatedId)
    if (kitchen) return [kitchen]
    const grantedIds = await readLegacyMiseboxKitchenIds(event, db, uid)
    return grantedIds.includes(designatedId) ? readLegacyMiseboxKitchens(db, [designatedId]) : []
  }

  const [owned, grantedIds] = await Promise.all([
    readKitchenCollection(db, uid),
    readLegacyMiseboxKitchenIds(event, db, uid),
  ])
  const ownedIds = new Set(owned.map(kitchen => kitchen.id))
  const granted = await readLegacyMiseboxKitchens(db, grantedIds.filter(id => !ownedIds.has(id)))
  return [...owned, ...granted]
})
