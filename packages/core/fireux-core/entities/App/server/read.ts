// packages/core/fireux-core/entities/App/server/read.ts
import { FieldPath, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import { APP_ROLES, type AppDocument } from './app.model'
import { isFirestoreDocumentId } from '../../../server/utils/firestore-document-id'

export function isConfiguredAppId(appId: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(appId) && isFirestoreDocumentId(appId)
}

/** Match the active App's role and stored membership against the deployment scope. */
export function matchActiveAppBinding(
  data: Record<string, unknown> | undefined,
  ecosystemId: string | undefined,
) {
  if (data?.status !== 'active' || data.ecosystem_id !== ecosystemId ||
    (ecosystemId !== undefined && !ecosystemId.trim())) return

  const role = APP_ROLES.find(value => value === data.role)
  if (role === 'standalone') return { role, ecosystem_id: ecosystemId } as const
  if (role && ecosystemId !== undefined) return { role, ecosystem_id: ecosystemId } as const
}

export async function readAppDetail(db: Firestore, ecosystemId: string | undefined, id: unknown) {
  const appId = typeof id === 'string' ? id.trim() : ''
  if (!isFirestoreDocumentId(appId)) {
    throw createError({
      statusCode: 400,
      statusMessage: appId ? 'App id is invalid.' : 'App id is required.',
    })
  }

  const snapshot = await db.collection('apps').doc(appId).get()
  const app = toPublicApp(snapshot.data(), snapshot.id, ecosystemId)

  if (!app) throw createError({ statusCode: 404, statusMessage: 'App not found' })
  return app
}

export async function readAppCollection(
  db: Firestore,
  ecosystemId: string,
  input: { limit?: unknown; cursor?: unknown },
) {
  const limit = typeof input.limit === 'string' && /^[0-9]+$/.test(input.limit)
    ? Number(input.limit)
    : input.limit === undefined ? 24 : NaN
  const cursor = input.cursor
  if (!Number.isInteger(limit) || limit < 1 || limit > 100 ||
    (cursor !== undefined && (typeof cursor !== 'string' || !isFirestoreDocumentId(cursor)))) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid App page request' })
  }

  const query = db.collection('apps')
    .where('ecosystem_id', '==', ecosystemId)
    .where('status', '==', 'active')
    .orderBy(FieldPath.documentId())
    .limit(limit + 1)
  const snapshot = await (cursor === undefined ? query : query.startAfter(cursor)).get()
  const items = snapshot.docs.slice(0, limit).map(document => {
    const app = toPublicApp(document.data(), document.id, ecosystemId)
    if (!app) throw createError({ statusCode: 409, statusMessage: 'Invalid stored App' })
    return app
  })

  return {
    items,
    nextCursor: snapshot.size > limit ? items.at(-1)!.id : null,
  }
}

const SOCIAL_LINK_FIELDS = [
  'website',
  'twitter',
  'github',
  'linkedin',
  'instagram',
  'facebook',
  'youtube',
  'email',
] as const satisfies readonly (keyof NonNullable<AppDocument['social_links']>)[]
const MEDIA_FIELDS = [
  'thumbnail_url',
  'logo_url',
  'wordmark_light_url',
  'wordmark_dark_url',
  'cover_url',
] as const satisfies readonly (keyof NonNullable<AppDocument['media']>)[]

function appLinks<Key extends string>(value: unknown, keys: readonly Key[]) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return

  const fields = value as Record<string, unknown>
  const links: Partial<Record<Key, string>> = {}
  for (const key of keys) {
    if (!Object.hasOwn(fields, key)) continue
    const field = fields[key]
    if (typeof field !== 'string') continue

    if (key === 'email') {
      const address = field.trim().replace(/^mailto:/i, '')
      if (/^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(address)) links[key] = field
    } else {
      const url = URL.parse(field)
      if (url && (url.protocol === 'https:' || url.protocol === 'http:') &&
        !url.username && !url.password) links[key] = field
    }
  }
  return Object.keys(links).length ? links : undefined
}

function optionalText(value: unknown) {
  return typeof value === 'string' && value.trim() ? value : undefined
}

/** Select public App fields. Firestore supplies the ID. */
function toPublicApp(data: Record<string, unknown> | undefined, id: string, ecosystemId: string | undefined) {
  const binding = matchActiveAppBinding(data, ecosystemId)
  if (!id || !data || !binding || typeof data.name !== 'string') return

  return {
    ...binding,
    id,
    status: 'active',
    name: data.name,
    short_name: optionalText(data.short_name),
    tagline: optionalText(data.tagline),
    description: optionalText(data.description),
    social_links: appLinks(data.social_links, SOCIAL_LINK_FIELDS),
    media: appLinks(data.media, MEDIA_FIELDS),
  } as const
}
