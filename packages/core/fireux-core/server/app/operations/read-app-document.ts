import { APP_ROLES, type AppDocument } from '../models/app.model'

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

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

function hasOptionalStringFields<Key extends string>(
  value: unknown,
  fields: readonly Key[]
): value is Partial<Record<Key, string>> {
  if (!isRecord(value)) return false
  const keys = Object.keys(value)
  return (
    keys.every((field) => fields.some(allowed => allowed === field)) &&
    keys.every((field) => typeof value[field] === 'string')
  )
}

function isStamp(value: unknown, allowAppId = false): value is AppDocument['created'] {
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

/** Validate an active App and select its public fields. Firestore supplies the ID. */
export function readAppDocument(raw: unknown, id: string) {
  if (!id || !isRecord(raw)) return null
  const { status, name, short_name, tagline, description, social_links, media, ecosystem_id } = raw
  const role = APP_ROLES.find(value => value === raw.role)
  if (
    !role || status !== 'active' ||
    (ecosystem_id !== undefined && (typeof ecosystem_id !== 'string' || !ecosystem_id.trim())) ||
    typeof name !== 'string' ||
    (short_name !== undefined && typeof short_name !== 'string') ||
    (tagline !== undefined && typeof tagline !== 'string') ||
    (description !== undefined && typeof description !== 'string') ||
    (social_links !== undefined && !hasOptionalStringFields(social_links, SOCIAL_LINK_FIELDS)) ||
    (media !== undefined && !hasOptionalStringFields(media, MEDIA_FIELDS)) ||
    !isStamp(raw.created, true) ||
    !isStamp(raw.updated)
  ) {
    return null
  }
  const fields = {
    id,
    status,
    name,
    short_name,
    tagline,
    description,
    social_links,
    media,
  } as const

  if (role === 'standalone') return { ...fields, role, ecosystem_id } as const
  if (ecosystem_id === undefined) return null
  return { ...fields, role, ecosystem_id } as const
}
