// projects/fireux/go-qr/server/utils/goQrDocs.ts
import type { H3Event } from 'h3'

export type GoQrDocRecord = {
  id: string
  slug: string
  title?: string
  file_url: string
  file_name: string
  file_type: string
  storage_path?: string
  display_label?: string
  qr_centre_label?: string
  created?: unknown
  updated?: unknown
}

const reservedGoQrDocSlugs = new Set([
  'about',
  'account',
  'admin',
  'api',
  'apps',
  'assets',
  'auth',
  'blog',
  'dashboard',
  'diagnostics',
  'doc',
  'docs',
  'get-started',
  'help',
  'img',
  'legal',
  'nuxt',
  'onboarding',
  'pricing',
  'privacy',
  'products',
  'solutions',
  'static',
  'terms',
  'tools',
  'users',
  'workspace',
])

export function normalizeGoQrDocSlug(value: unknown) {
  if (typeof value !== 'string') return ''
  return value.trim().toLowerCase()
    .replace(/[äæ]/g, 'ae').replace(/[öœ]/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function validateGoQrDocSlug(slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !isFirestoreDocumentId(slug)) {
    return { isValid: false, message: 'Invalid doc path.' }
  }
  if (reservedGoQrDocSlugs.has(slug)) {
    return { isValid: false, message: 'This doc path is reserved.' }
  }
  return { isValid: true }
}

export function goQrPublicBaseUrl() {
  const { siteUrl } = useRuntimeConfig().public.fireux
  return String(siteUrl || 'https://go-qr.web.app').replace(/\/+$/, '')
}

export function goQrDocBaseUrl() {
  return `${goQrPublicBaseUrl()}/doc`
}

export function goQrDocUrl(slug: string) {
  return `${goQrDocBaseUrl()}/${encodeURIComponent(slug)}`
}

export function goQrDocQrUrl(slug: string) {
  return `${goQrDocUrl(slug)}/qr`
}

export function goQrDocRef(event: H3Event, slug: string) {
  return useFirestoreServer(event).collection('docs').doc(slug)
}

export async function readGoQrDocRecord(event: H3Event, slug: string) {
  const id = normalizeGoQrDocSlug(slug)
  const validation = validateGoQrDocSlug(id)
  if (!validation.isValid) return null

  const snap = await goQrDocRef(event, id).get()
  if (!snap.exists || snap.get('status') !== 'published' || snap.get('storage_owner') !== 'go-qr') return null

  return {
    id: snap.id,
    ...snap.data(),
  } as GoQrDocRecord
}

export function serializeGoQrDocRecord(record: GoQrDocRecord) {
  return {
    id: record.id,
    slug: record.slug,
    title: record.title || record.display_label || record.slug,
    file_url: record.file_url,
    file_name: record.file_name,
    file_type: record.file_type,
    storage_path: record.storage_path || '',
    display_label: record.display_label || record.title || record.slug,
    qr_centre_label: record.qr_centre_label || 'Q',
    public_url: goQrDocUrl(record.slug),
    qr_url: goQrDocQrUrl(record.slug),
  }
}
