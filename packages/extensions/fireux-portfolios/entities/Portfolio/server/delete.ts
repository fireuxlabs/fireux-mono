// packages/extensions/fireux-portfolios/entities/Portfolio/server/delete.ts
import type { DocumentReference, Transaction } from 'firebase-admin/firestore'
import { readPortfolioDetail } from './read'

export async function deletePortfolio(reference: DocumentReference, transaction: Transaction) {
  await readPortfolioDetail(reference, transaction)
  transaction.delete(reference)
}
