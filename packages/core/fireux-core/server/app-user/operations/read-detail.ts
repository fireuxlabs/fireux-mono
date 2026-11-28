import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { APP_USER_ROLES, APP_USER_SUBSCRIPTIONS } from '../models/app-user.model'

export async function readAppUserDetail(db: Firestore, appId: string, uid: string) {
  const snapshot = await db.collection('apps').doc(appId).collection('users').doc(uid).get()
  const data = snapshot.data()
  if (!data) {
    throw createError({ statusCode: 404, statusMessage: 'App membership not found' })
  }

  return projectAppUser(appId, data)
}

export function projectAppUser(appId: string, data: Record<string, unknown>) {
  const membership = parseAppUserMembership(data)
  if (!membership) {
    throw createError({ statusCode: 409, statusMessage: 'Invalid stored App membership' })
  }

  return { appId, ...membership }
}

function parseAppUserMembership(data: Record<string, unknown>) {
  const role = APP_USER_ROLES.find((value) => value === data.role)
  const subscription = APP_USER_SUBSCRIPTIONS.find(
    (value) => value === data.subscription
  )
  return role && subscription ? { role, subscription } : null
}
