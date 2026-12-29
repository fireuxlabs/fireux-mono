// packages/ecosystem/fireux-sharer/server/api/share-profile.get.ts
import { requireActiveApp } from 'fireux-core/server/app'
import { createError, defineEventHandler, setResponseHeader } from 'h3'
import type { ShareProfileLink } from '../../src/runtime/share-profile/models/share-profile.model'

function publicLink(value: unknown): ShareProfileLink[] {
  if (!value || typeof value !== 'object') return []
  const { id, label, url } = value as Record<string, unknown>
  if (typeof id !== 'string' || !id.trim() || id.length > 80 ||
    typeof label !== 'string' || !label.trim() || label.length > 40 ||
    typeof url !== 'string' || url.length > 2048 || /[\s\\]/.test(url)) return []

  if (id === 'email' || label.toLowerCase() === 'email') {
    if (id !== 'email' || label !== 'Email' || url.length > 254 ||
      !/^[^@?#%]+@[^@?#%]+\.[^@?#%]+$/.test(url)) return []
  } else {
    if (!/^https?:\/\//i.test(url) || !URL.canParse(url)) return []
    const target = new URL(url)
    if (target.username || target.password) return []
  }
  return [{ id, label, url }]
}

export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const config = useRuntimeConfig(event)
  const appId = config.fireux.shareProfileAppId
  if (!appId || appId !== config.public.fireux.appId ||
    config.fireux.ecosystemId !== 'sharer' || config.firebase.databaseId !== 'sharer') {
    throw createError({ statusCode: 404, statusMessage: 'Profile unavailable' })
  }
  const db = useFirestoreServer(event)
  return db.runTransaction(async (transaction) => {
    const app = await requireActiveApp(event, transaction)
    const profile = (await transaction.get(db.collection('share_profiles').doc(app.id))).data()
    if (!profile) return []
    if (profile.app_id !== app.id || !Array.isArray(profile.links) || profile.links.length > 10) {
      throw createError({ statusCode: 404, statusMessage: 'Profile unavailable' })
    }
    return profile.links.flatMap(publicLink)
  }, { readOnly: true })
})
