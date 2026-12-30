// packages/extensions/fireux-portfolios/server/api/portfolio/index.post.ts
import { createError, defineEventHandler, getQuery, readBody, sendNoContent, setResponseHeader, setResponseStatus } from 'h3'
import { prepareEntityAttachment } from 'fireux-core/server/app-user/create'
import { createPortfolio } from '../../../entities/Portfolio/server/create'
import type { PortfolioCreate } from '../../../entities/Portfolio/shared/portfolio.model'

export const postPortfolio = defineEventHandler(async event => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const { intent } = getQuery(event)
  if (intent !== undefined) throw createError({ statusCode: 400 })
  const input = await readBody<PortfolioCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const { initial: attach } = await prepareEntityAttachment(event, uid, 'portfolio', transaction)
    if (!attach) return
    const portfolio = createPortfolio(db, transaction, input)
    attach(portfolio.id)
    return portfolio
  })
  if (!saved) return sendNoContent(event)
  setResponseStatus(event, 201)
  return saved
})

// Keep Nitro closed until the configured database protects App and AppUser references.
export default defineEventHandler(() => {
  throw createError({ statusCode: 503 })
})
