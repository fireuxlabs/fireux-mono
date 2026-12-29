// projects/fireux/sproochli/server/utils/sproochliMenuProviderAuth.ts
import {
  createError,
  getHeader,
  type H3Event,
} from 'h3'
import type {
  SproochliHostTarget,
} from 'fireux-sproochli/runtime/host'
import { OAuth2Client } from 'google-auth-library'

const verifier = new OAuth2Client()

type SproochliMenuProviderSourceScope = {
  serviceAccountEmail: string
  firebaseProjectId: string
  databaseId: string
  appIds: string[]
}

const text = (value: unknown) => String(value ?? '').trim()

function parseSourceScopes(value: string): SproochliMenuProviderSourceScope[] {
  if (!value.trim()) return []

  let parsed: unknown
  try {
    parsed = JSON.parse(value)
  } catch {
    throw new Error('Sproochli Menu provider source scopes are invalid.')
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Sproochli Menu provider source scopes are invalid.')
  }

  return parsed.map((entry) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      throw new Error('Sproochli Menu provider source scopes are invalid.')
    }
    const source = entry as Record<string, unknown>
    const scope = {
      serviceAccountEmail: text(source.service_account_email).toLowerCase(),
      firebaseProjectId: text(source.firebase_project_id),
      databaseId: text(source.database_id),
      appIds: Array.isArray(source.app_ids)
        ? [...new Set(source.app_ids.map(text).filter(Boolean))]
        : [],
    }
    if (
      !scope.serviceAccountEmail.endsWith('.gserviceaccount.com') ||
      !scope.firebaseProjectId ||
      scope.databaseId !== 'sproochli' ||
      !scope.appIds.length
    ) {
      throw new Error('Sproochli Menu provider source scopes are invalid.')
    }
    return scope
  })
}

function receiverConfig() {
  const audience = text(
    process.env.SPROOCHLI_MENU_PROVIDER_OIDC_AUDIENCE
  )
  const scopes = parseSourceScopes(
    String(process.env.SPROOCHLI_MENU_PROVIDER_SOURCE_SCOPES || '')
  )
  let audienceUrl: URL
  try {
    audienceUrl = new URL(audience)
  } catch {
    throw new Error('Sproochli Menu provider authentication is unavailable.')
  }
  if (audienceUrl.protocol !== 'https:' || !scopes.length) {
    throw new Error('Sproochli Menu provider authentication is unavailable.')
  }
  return { audience: audienceUrl.toString(), scopes }
}

function isLoopbackDevelopmentRequest(event: H3Event) {
  if (process.env.NODE_ENV === 'production') return false
  const address = text(event.node.req.socket.remoteAddress).toLowerCase()
  return (
    address === '127.0.0.1' ||
    address === '::1' ||
    address === '::ffff:127.0.0.1'
  )
}

export async function assertSproochliMenuProviderAccess(
  event: H3Event,
  host: SproochliHostTarget
) {
  if (isLoopbackDevelopmentRequest(event)) {
    return { kind: 'local-development' as const }
  }

  let config: ReturnType<typeof receiverConfig>
  try {
    config = receiverConfig()
  } catch {
    throw createError({
      statusCode: 503,
      statusMessage: 'Sproochli Menu provider is unavailable.',
    })
  }

  const idToken = /^Bearer ([^\s]+)$/i.exec(getHeader(event, 'authorization') ?? '')?.[1]
  if (!idToken) throw createError({ statusCode: 401, statusMessage: 'Sproochli Menu provider authentication is required.' })

  const ticket = await verifier.verifyIdToken({ idToken, audience: config.audience, maxExpiry: 3600 }).catch(() => null)
  const claims = ticket?.getPayload()
  const email = text(claims?.email).toLowerCase()
  if (!claims || !['accounts.google.com', 'https://accounts.google.com'].includes(claims.iss) ||
    !text(claims.sub) || claims.email_verified !== true || !/^[^\s@]+@[^\s@]+\.gserviceaccount\.com$/.test(email)) {
    throw createError({ statusCode: 401, statusMessage: 'Sproochli Menu provider authentication failed.' })
  }

  const authorized = config.scopes.some(scope =>
    scope.serviceAccountEmail === email &&
    scope.firebaseProjectId === host.firebaseProjectId &&
    scope.databaseId === host.databaseId &&
    scope.appIds.includes(host.appId)
  )
  if (!authorized) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Sproochli Menu provider source is not authorized.',
    })
  }
  return {
    kind: 'service-account' as const,
    serviceAccountEmail: email,
  }
}
