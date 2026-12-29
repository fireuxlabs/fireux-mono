// packages/extensions/fireux-portfolios/entities/Portfolio/server/update.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { readPortfolioDetail } from './read'

export async function updatePortfolio(reference: DocumentReference, transaction: Transaction, input: unknown) {
  const { portfolio } = await readPortfolioDetail(reference, transaction)
  const result = readEntityFields(input)
  if ('error' in result) throw createError({ statusCode: 400, statusMessage: result.error })
  const { changes } = result
  transaction.update(reference, changes)
  return { ...portfolio, ...changes }
}
