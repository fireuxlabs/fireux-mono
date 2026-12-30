// packages/extensions/fireux-portfolios/server/api/portfolio/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updatePortfolio } from '../../../entities/Portfolio/server/update'
import type { PortfolioRead, PortfolioUpdate } from '../../../entities/Portfolio/shared/portfolio.model'

export const patchPortfolio = defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<PortfolioUpdate>(event)
  const db = useFirestoreServer(event)

  return db.runTransaction(async transaction => {
    const { refs } = await readAppParticipation(event, uid, transaction)
    if (!refs.some(ref => ref.type === 'portfolio' && ref.id === id)) throw createError({ statusCode: 404 })
    return updatePortfolio(db, transaction, id, input)
  })
})

// Keep Nitro closed until the configured database protects App and AppUser references.
export default defineEventHandler(async (): Promise<PortfolioRead> => {
  throw createError({ statusCode: 503 })
})
