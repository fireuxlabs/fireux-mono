// packages/extensions/fireux-portfolios/entities/Portfolio/server/update.ts
import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PortfolioRead, PortfolioUpdate } from '../shared/portfolio.model'
import { readPortfolioDetail } from './read'

export async function updatePortfolio(db: Firestore, id: string, input: PortfolioUpdate): Promise<PortfolioRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Portfolio ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  await updateEntityDocument(db.collection('portfolios').doc(id), result.changes)
  return readPortfolioDetail(db, id)
}
