// packages/extensions/fireux-kitchens/server/api/kitchen/creation.get.ts
import { defineEventHandler, setResponseHeader } from 'h3'
import { hasMiseboxKitchenWorkspace } from '../../../entities/Kitchen/server/read-scope'

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { signInProvider } = await requireFirebaseUser(event)
  return { creationAvailable: signInProvider !== 'anonymous' && hasMiseboxKitchenWorkspace(event) }
})
