// packages/extensions/fireux-portfolios/entities/Portfolio/server/delete.ts
import type { Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function deletePortfolio(db: Firestore, transaction: Transaction, id: string): Promise<void> {
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Portfolio ID' })
  const portfolio = db.collection('portfolios').doc(id)
  const current = await transaction.get(portfolio)
  if (!current.exists) throw createError({ statusCode: 404 })
  if (current.get('identity.logo') != null) throw createError({ statusCode: 409 })

  for (const child of ['compliance-records', 'documents', 'document-links', 'tasks']) {
    const linked = await transaction.get(portfolio.collection(child).select().limit(1))
    if (!linked.empty) throw createError({ statusCode: 409 })
  }
  for (const root of ['properties', 'clients']) {
    const linked = await transaction.get(db.collection(root).where('portfolio_id', '==', id).select().limit(1))
    if (!linked.empty) throw createError({ statusCode: 409 })
  }
  if ((await portfolio.listCollections()).length) throw createError({ statusCode: 409 })
  transaction.delete(portfolio)
}
