// packages/core/fireux-core/entities/App/server/read.ts
import { isFirestoreDocumentId } from '../../../server/utils/firestore-document-id'

const APP_ROLES = ['global', 'tenant', 'standalone'] as const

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
