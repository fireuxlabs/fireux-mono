import type { Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { matchActiveAppBinding } from '../app/read'
import { APP_USER_ROLES, APP_USER_SUBSCRIPTIONS } from './app-user.model'

export async function readAppUserDetail(db: Firestore, appId: string, ecosystemId: string | undefined, uid: string) {
  const app = db.collection('apps').doc(appId)
  const membership = app.collection('users').doc(uid)
  const [appSnapshot, memberSnapshot] = await db.getAll(app, membership)
  if (!matchActiveAppBinding(appSnapshot?.data(), ecosystemId)) {
    throw createError({ statusCode: 404, statusMessage: 'App is unavailable' })
  }

  const data = memberSnapshot?.data()
  if (!data) {
    throw createError({ statusCode: 404, statusMessage: 'App membership not found' })
  }

  return toAppUserResponse(appId, data)
}

export function toAppUserResponse(appId: string, data: Record<string, unknown>) {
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
