// packages/extensions/fireux-portfolios/entities/Portfolio/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { PortfolioRead } from '../shared/portfolio.model'

function toPortfolioRead(doc: DocumentSnapshot): PortfolioRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export async function readPortfolioCollection(db: Firestore): Promise<PortfolioRead[]> {
  const { docs } = await db.collection('portfolios').select('name', 'description').get()
  return docs.flatMap(doc => toPortfolioRead(doc) ?? [])
}

export async function readPortfolioDetail(reference: DocumentReference, transaction?: Transaction): Promise<PortfolioRead> {
  // Private operations stay parked even when ordinary Detail is available.
  if (transaction) throw createError({ statusCode: 503 })
  const [doc] = await reference.firestore.getAll(reference, { fieldMask: ['name', 'description'] })
  const portfolio = doc && toPortfolioRead(doc)
  if (!portfolio) throw createError({ statusCode: 404 })
  return portfolio
}
