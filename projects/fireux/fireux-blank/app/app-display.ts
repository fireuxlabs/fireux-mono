import { APP_ROLES, APP_STATUSES, type App } from 'fireux-core/app'

export type AppSummary = Pick<App, 'id' | 'name' | 'tagline'> &
  Partial<Pick<App, 'role' | 'status'>>

function displayText(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined
}

export function readAppSummary(id: App['id'], data: Record<string, unknown>): AppSummary | null {
  const name = displayText(data.name)
  if (!name) return null

  return {
    id,
    name,
    tagline: displayText(data.tagline),
    role: APP_ROLES.find(role => role === data.role),
    status: APP_STATUSES.find(status => status === data.status),
  }
}

export function readAppDetail(id: App['id'], data: Record<string, unknown>) {
  const summary = readAppSummary(id, data)
  if (!summary) return null

  const { media, social_links } = data
  const images = media && typeof media === 'object' ? media as Record<string, unknown> : {}
  const socials = social_links && typeof social_links === 'object' ? social_links as Record<string, unknown> : {}

  return {
    ...summary,
    description: displayText(data.description),
    media: {
      logo_url: displayText(images.logo_url),
      cover_url: displayText(images.cover_url),
    },
    social_links: {
      website: displayText(socials.website),
      twitter: displayText(socials.twitter),
      github: displayText(socials.github),
      linkedin: displayText(socials.linkedin),
      instagram: displayText(socials.instagram),
      facebook: displayText(socials.facebook),
      youtube: displayText(socials.youtube),
      email: displayText(socials.email),
    },
  }
}
