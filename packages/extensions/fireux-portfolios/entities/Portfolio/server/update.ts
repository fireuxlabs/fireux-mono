// packages/extensions/fireux-portfolios/entities/Portfolio/server/update.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { identityPatch } from 'fireux-workspace/server/identity'
import { portfolioIdentityFields, type PortfolioRead, type PortfolioUpdate } from '../shared/portfolio.model'
import { toPortfolioRead } from './read'

export async function updatePortfolio(db: Firestore, transaction: Transaction, id: string, input: PortfolioUpdate): Promise<PortfolioRead> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Portfolio ID' })
  const reference = db.collection('portfolios').doc(id)
  const doc = await transaction.get(reference)
  const current = toPortfolioRead(doc)
  if (!current) throw createError({ statusCode: 404 })
  const { changes, patch } = identityPatch(input, portfolioIdentityFields, doc)
  transaction.update(reference, patch)
  return { ...current, ...changes }
}
