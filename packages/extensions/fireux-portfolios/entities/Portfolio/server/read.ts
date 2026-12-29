// packages/extensions/fireux-portfolios/entities/Portfolio/server/read.ts
import type { DocumentReference, DocumentSnapshot, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { Portfolio } from '../shared/portfolio.model'

function toPortfolioResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies Portfolio & { id: string }
}

export async function readPortfolioCollection(db: Firestore, ids: string[]) {
  if (!ids.length) return []
  const collection = db.collection('portfolios')
  const docs = await db.getAll(...ids.map(id => collection.doc(id)))
  return docs.flatMap(doc => toPortfolioResponse(doc) ?? [])
}

export async function readPortfolioDetail(reference: DocumentReference, transaction?: Transaction) {
  const snapshot = transaction ? await transaction.get(reference) : await reference.get()
  const portfolio = toPortfolioResponse(snapshot)
  if (!portfolio) throw createError({ statusCode: 404, statusMessage: 'Portfolio not found' })
  return { reference, portfolio }
}
