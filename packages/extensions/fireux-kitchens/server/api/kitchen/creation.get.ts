// packages/extensions/fireux-kitchens/server/api/kitchen/creation.get.ts
import { defineEventHandler, setResponseHeader } from 'h3'
import { isKitchenMenuWriteTarget } from '../../kitchen/digital-menu-access'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { signInProvider } = await requireFirebaseUser(event)
  return { creationAvailable: signInProvider !== 'anonymous' && isKitchenMenuWriteTarget(event) }
})
