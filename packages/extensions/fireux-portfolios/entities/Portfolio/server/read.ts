// packages/extensions/fireux-portfolios/entities/Portfolio/server/read.ts
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityCollection, readWorkspaceEntityDetail,
  requireWorkspaceEntity, type WorkspaceEntityScope,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import type { Portfolio } from '../shared/portfolio.model'

export function requirePortfolioWorkspace(event: H3Event) {
  return requireWorkspaceEntity(event, { type: 'portfolio', collection: 'portfolios' })
}

function toPortfolioResponse(snapshot: DocumentSnapshot) {
  const { name, description } = snapshot.data() ?? {}
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return
  return { id: snapshot.id, name, description } satisfies Portfolio & { id: string }
}

export async function readPortfolioCollection(event: H3Event) {
  const scope = await requirePortfolioWorkspace(event)
  const root = isEntityEmulator(event) ? await entityEmulatorRoot(event, scope.uid) : undefined
  const docs = root
    ? (await root.collection('portfolios').get()).docs
    : await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => toPortfolioResponse(doc) ?? [])
}

export async function readPortfolioDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400 })
  if (isEntityEmulator(scope.event)) {
    const root = await entityEmulatorRoot(scope.event, scope.uid, transaction)
    const reference = root.collection('portfolios').doc(id)
    const snapshot = transaction ? await transaction.get(reference) : await reference.get()
    return toPortfolioDetail(snapshot)
  }
  return toPortfolioDetail(await readWorkspaceEntityDetail(scope, id, transaction))
}

function toPortfolioDetail(snapshot: DocumentSnapshot) {
  const portfolio = toPortfolioResponse(snapshot)
  if (!portfolio) throw createError({ statusCode: 404, statusMessage: 'Portfolio not found' })
  return { reference: snapshot.ref, portfolio }
}
