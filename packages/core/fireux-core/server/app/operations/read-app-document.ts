import { APP_ROLES, APP_STATUSES, type App } from '../../../shared/app/models/app.model.ts'

const APP_FIELDS = new Set([
  'ecosystem_id',
  'role',
  'status',
  'name',
  'short_name',
  'tagline',
  'description',
  'social_links',
  'media',
])
const SOCIAL_LINK_FIELDS = [
  'website',
  'twitter',
  'github',
  'linkedin',
  'instagram',
  'facebook',
  'youtube',
  'email',
] as const
const MEDIA_FIELDS = [
  'thumbnail_url',
  'logo_url',
  'wordmark_light_url',
  'wordmark_dark_url',
  'cover_url',
] as const

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

function hasOptionalStringFields(
  value: unknown,
  fields: readonly string[]
): value is Record<string, string | undefined> {
  if (!isRecord(value)) return false
  const keys = Object.keys(value)
  return (
    keys.every((field) => fields.includes(field)) &&
    keys.every((field) => typeof value[field] === 'string')
  )
}

function isStamp(value: unknown, allowAppId = false): value is App['created'] {
  if (!isRecord(value) || !isRecord(value.at)) return false
  if (
    typeof value.at.seconds !== 'number' ||
    typeof value.at.nanoseconds !== 'number'
  ) {
    return false
  }
  return (
    Object.keys(value).every(
      (key) => key === 'at' || key === 'by' || (allowAppId && key === 'app_id')
    ) &&
    (value.by === undefined || typeof value.by === 'string') &&
    (value.app_id === undefined ||
      (allowAppId && typeof value.app_id === 'string'))
  )
}

type PublicApp = Omit<App, 'context' | 'created' | 'updated'> & {
  created: Omit<App['created'], 'by'>
  updated: Omit<App['updated'], 'by'>
}

/** Validate a stored App and select its public fields. Firestore supplies the ID. */
export function readAppDocument(raw: unknown, id: string): PublicApp | null {
  if (!id || !isRecord(raw)) return null
  const ecosystemId = raw.ecosystem_id
  if (
    (ecosystemId === undefined
      ? raw.role !== 'standalone'
      : typeof ecosystemId !== 'string' || !ecosystemId.trim()) ||
    !APP_ROLES.some((role) => role === raw.role) ||
    !APP_STATUSES.some((status) => status === raw.status) ||
    typeof raw.name !== 'string' ||
    (raw.short_name !== undefined && typeof raw.short_name !== 'string') ||
    (raw.tagline !== undefined && typeof raw.tagline !== 'string') ||
    (raw.description !== undefined && typeof raw.description !== 'string') ||
    (raw.social_links !== undefined &&
      !hasOptionalStringFields(raw.social_links, SOCIAL_LINK_FIELDS)) ||
    (raw.media !== undefined &&
      !hasOptionalStringFields(raw.media, MEDIA_FIELDS)) ||
    !isStamp(raw.created, true) ||
    !isStamp(raw.updated)
  ) {
    return null
  }
  // Project canonical fields only. Unrelated stored metadata must neither
  // hide the App nor become an alternate relationship authority.
  const fields = Object.fromEntries(
    Object.entries(raw).filter(([key]) => APP_FIELDS.has(key))
  )
  const projectStamp = (stamp: App['created']) => ({
    at: { seconds: stamp.at.seconds, nanoseconds: stamp.at.nanoseconds },
  })
  return {
    ...fields,
    id,
    created: {
      ...projectStamp(raw.created),
      ...(raw.created.app_id !== undefined
        ? { app_id: raw.created.app_id }
        : {}),
    },
    updated: projectStamp(raw.updated),
  } as PublicApp
}
