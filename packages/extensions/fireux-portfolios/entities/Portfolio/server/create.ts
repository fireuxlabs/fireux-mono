// packages/extensions/fireux-portfolios/entities/Portfolio/server/create.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Portfolio } from '../shared/portfolio.model'

export function createPortfolio(db: Firestore, transaction: Transaction, input: unknown) {
  const result = readEntityFields(input)
  if ('error' in result || !result.changes.name) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a valid Portfolio name and description.' })
  }
  const document: Portfolio = { name: result.changes.name, description: result.changes.description ?? '' }
  const reference = db.collection('portfolios').doc()
  transaction.create(reference, document)
  return { id: reference.id, ...document }
}
