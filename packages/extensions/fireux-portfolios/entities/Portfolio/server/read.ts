// packages/extensions/fireux-portfolios/entities/Portfolio/server/read.ts
import type { DocumentSnapshot } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityCollection, readWorkspaceEntityDetail, requireWorkspaceEntity,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { Portfolio } from './portfolio.model'

export function requirePortfolioWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'portfolio', collection: 'portfolios' })
}

function projectPortfolio(snapshot: DocumentSnapshot): (Portfolio & { id: string }) | undefined {
  const data = snapshot.data()
  if (!data) return
  const { name, description, identity } = data
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  if (identity === undefined && 'owner_id' in data) return
  if (identity !== undefined && (!identity || typeof identity !== 'object' || Array.isArray(identity))) return
  return { id: snapshot.id, name, description }
}

export async function readPortfolioCollection(event: H3Event) {
  const scope = await requirePortfolioWorkspace(event)
  const docs = await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => projectPortfolio(doc) ?? [])
}

export async function readPortfolioDetail(event: H3Event) {
  const scope = await requirePortfolioWorkspace(event)
  const id = getRouterParam(event, 'id', { decode: true })
  const portfolio = projectPortfolio(await readWorkspaceEntityDetail(scope, id))
  if (!portfolio) throw createError({ statusCode: 404, statusMessage: 'Portfolio not found' })
  return portfolio
}
