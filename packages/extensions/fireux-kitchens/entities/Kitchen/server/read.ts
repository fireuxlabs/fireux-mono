// packages/extensions/fireux-kitchens/entities/Kitchen/server/read.ts
import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore'
import {
  readWorkspaceEntityCollection, readWorkspaceEntityDetail,
  requireWorkspaceEntity, type WorkspaceEntityScope,
} from 'fireux-workspace/server/read'
import { createError, getRouterParam, type H3Event } from 'h3'
import { readKitchenMenus } from '../../Menu/server/read'
import type { Kitchen } from '../shared/kitchen.model'
import { readKitchenIdentity } from './identity'

export const kitchenWorkspace = { appId: 'misebox-app', type: 'kitchen', collection: 'kitchens' } as const

export function hasKitchenScope(event: H3Event) {
  const { kitchen } = useRuntimeConfig(event)
  return kitchen.scope === 'owned' && kitchen.id === ''
}

export function requireKitchenWorkspace(event: H3Event) {
  if (!hasKitchenScope(event)) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  return requireWorkspaceEntity(event, kitchenWorkspace)
}

export function projectKitchen(snapshot: DocumentSnapshot) {
  const kitchen = snapshot.data()
  if (!kitchen) return null
  const { name, description, menus } = kitchen
  if (typeof name !== 'string' || !name.trim() || typeof description !== 'string') return null

  return {
    id: snapshot.id, name, description,
    identity: readKitchenIdentity(kitchen),
    menus: readKitchenMenus(menus),
  } satisfies Kitchen & { id: string }
}

export async function readKitchenCollection(event: H3Event) {
  const scope = await requireKitchenWorkspace(event)
  const docs = await readWorkspaceEntityCollection(scope)
  return docs.flatMap(doc => projectKitchen(doc) ?? [])
}

export async function readKitchenDetail(scope: WorkspaceEntityScope, transaction?: Transaction) {
  const id = getRouterParam(scope.event, 'id', { decode: true })
  const snapshot = await readWorkspaceEntityDetail(scope, id, transaction)
  const kitchen = projectKitchen(snapshot)
  if (!kitchen) throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  return { reference: snapshot.ref, kitchen }
}
