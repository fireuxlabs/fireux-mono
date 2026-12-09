// packages/extensions/fireux-kitchens/entities/Kitchen/server/access.ts
import type { DocumentData, DocumentReference, Firestore, Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'

export async function readKitchenAccess(db: Firestore, uid: string, appId: string, transaction?: Transaction) {
  const membership = db.collection('apps').doc(appId).collection('users').doc(uid)
  const access = db.collection('kitchen_access').doc(uid)
  const references = appId === 'misebox-app' ? [membership, access] : [membership]
  const [member, grants] = await (transaction ? transaction.getAll(...references) : db.getAll(...references))
  const appUser = member?.data()
  const active = ['user', 'admin', 'dev'].includes(appUser?.role) &&
    ['free', 'pro', 'business'].includes(appUser?.subscription)

  return {
    uid,
    active,
    dev: active && appUser?.role === 'dev',
    grantedIds: active ? readGrantedIds(grants?.data(), appUser) : [],
  }
}

function readGrantedIds(index: DocumentData | undefined, appUser: DocumentData | undefined): string[] {
  const apps = index?.apps
  if (!index || Object.keys(index).some(key => key !== 'apps' && key !== 'id') ||
    !apps || typeof apps !== 'object' || Array.isArray(apps) ||
    Object.keys(apps).length > 100 ||
    Object.keys(apps).some(key => !key || key !== key.trim() || key.includes('/') ||
      ['__proto__', 'constructor', 'prototype'].includes(key)) ||
    !Object.hasOwn(apps, 'misebox-app') ||
    !appUser) return []

  const grant = apps['misebox-app']
  const created = appUser?.created?.at
  const bound = grant?.membership_created_at
  const ids: unknown = grant?.ids
  if (!grant || typeof grant !== 'object' || Array.isArray(grant) ||
    Object.keys(grant).some(key => key !== 'ids' && key !== 'membership_created_at') ||
    !created || !bound ||
    !Number.isSafeInteger(created.seconds) ||
    !Number.isInteger(created.nanoseconds) ||
    created.nanoseconds < 0 || created.nanoseconds >= 1_000_000_000 ||
    created.seconds !== bound.seconds || created.nanoseconds !== bound.nanoseconds ||
    !Array.isArray(ids) || ids.length > 50 || new Set(ids).size !== ids.length ||
    !ids.every(id => isFirestoreDocumentId(id))) return []

  return ids as string[]
}

type KitchenAccess = Awaited<ReturnType<typeof readKitchenAccess>>

export function kitchenAuthority(id: string, kitchen: DocumentData, access: KitchenAccess) {
  const granted = access.grantedIds.includes(id)
  const manager = access.active && (kitchen.manager_id === access.uid || (access.dev && granted))
  const operator = Array.isArray(kitchen.operator_ids) && kitchen.operator_ids.includes(access.uid)
  const read = access.active && (manager || operator || granted || kitchen.owner_id === access.uid)
  return { read, manager }
}

export async function requireKitchenManager(reference: DocumentReference, uid: string, transaction: Transaction) {
  // Manager mutations enter through the Misebox Workspace deployment.
  const access = await readKitchenAccess(reference.firestore, uid, 'misebox-app', transaction)
  const kitchen = await transaction.get(reference)
  const data = kitchen.data()
  if (!data || !kitchenAuthority(kitchen.id, data, access).manager) {
    throw createError({ statusCode: 404, statusMessage: 'Kitchen not found' })
  }
  return kitchen
}
