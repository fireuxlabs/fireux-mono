// packages/extensions/fireux-portfolios/server/api/portfolio/index.post.ts
import { readBody, setResponseStatus, defineEventHandler } from 'h3'
import { createPortfolio } from '../../../entities/Portfolio/server/create'

export default defineEventHandler(async (event) => {
  const access = await requireEntityAccess(event, 'portfolio', 'create')
  const input = await readBody(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    await access.ids(transaction)
    return createPortfolio(db, transaction, input)
  })
  setResponseStatus(event, 201)
  return saved
})
