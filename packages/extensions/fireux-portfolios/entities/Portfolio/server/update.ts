// packages/extensions/fireux-portfolios/entities/Portfolio/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PortfolioRead, PortfolioUpdate } from '../shared/portfolio.model'
import { toPortfolioRead } from './read'

export async function updatePortfolio(db: Firestore, transaction: Transaction, id: string, input: PortfolioUpdate): Promise<PortfolioRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Portfolio ID' })
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })

  const reference = db.collection('portfolios').doc(id)
  const current = toPortfolioRead(await transaction.get(reference))
  if (!current) throw createError({ statusCode: 404 })
  transaction.update(reference, result.changes)
  return { ...current, ...result.changes }
}
