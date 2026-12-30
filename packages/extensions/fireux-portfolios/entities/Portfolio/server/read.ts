// packages/extensions/fireux-portfolios/entities/Portfolio/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import type { PortfolioRead } from '../shared/portfolio.model'

export function toPortfolioRead(doc: DocumentSnapshot): PortfolioRead | undefined {
  const { name, description } = doc.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: doc.id, name, description }
}

export const {
  readCollection: readPortfolioCollection,
  readDetail: readPortfolioDetail,
} = createEntityReader('portfolios', ['name', 'description'], toPortfolioRead)
