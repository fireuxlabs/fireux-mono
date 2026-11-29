import { ECOSYSTEM_STATUSES, type EcosystemDocument } from '../ecosystem/ecosystem.model'

function publicUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return

  const url = URL.parse(value)
  if (url && (url.protocol === 'https:' || url.protocol === 'http:') &&
    !url.username && !url.password) return value
}

export function toEcosystemResponse(id: string, data: Record<string, unknown> | undefined) {
  const status = ECOSYSTEM_STATUSES.find(value => value === data?.status)
  if (!status || typeof data?.name !== 'string' || !data.name.trim()) return

  return {
    id,
    name: data.name,
    status,
    description: typeof data.description === 'string' ? data.description : undefined,
    image_url: publicUrl(data.image_url),
    website_url: publicUrl(data.website_url),
  } satisfies Partial<EcosystemDocument> & { id: string }
}
