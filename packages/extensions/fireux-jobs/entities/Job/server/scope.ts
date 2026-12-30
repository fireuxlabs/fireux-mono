// packages/extensions/fireux-jobs/entities/Job/server/scope.ts
import { createError, type H3Event } from 'h3'

export type JobReadScope = {
  categoryScope: 'all' | 'allowlist'
  categories: ReadonlySet<string>
  tenantAppId: string | null
}

function isCategoryId(value: unknown): value is string {
  return isFirestoreDocumentId(value) && value.length <= 120
}

export function jobReadScope(role: unknown, appId: unknown, jobs: Record<string, unknown>): JobReadScope {
  const validRole = role === 'global' || role === 'tenant' || role === 'standalone'
  const eligible = validRole && (role !== 'tenant' || isFirestoreDocumentId(appId))
  return {
    categoryScope: eligible && jobs.categoryScope === 'all' ? 'all' : 'allowlist',
    categories: new Set(eligible && Array.isArray(jobs.categories) ? jobs.categories.filter(isCategoryId) : []),
    tenantAppId: role === 'tenant' && isFirestoreDocumentId(appId) ? appId : null,
  }
}

export function requireJobRead(event: H3Event) {
  const { db, appId } = useFirestoreRead(event)
  const runtime = useRuntimeConfig(event)
  const ecosystemId = runtime.fireux?.ecosystemId
  const { role, jobs } = runtime.public.fireux as { role?: string, jobs?: Record<string, unknown> }
  if (!isFirestoreDocumentId(appId) || !isFirestoreDocumentId(ecosystemId)) throw createError({ statusCode: 404 })
  return { db, scope: { ...jobReadScope(role, appId, jobs ?? {}), ecosystemId } }
}

/** Cheap scope gate used before bounded linked-root hydration. */
export function isJobDirectoryCandidate(
  id: string,
  data: Record<string, unknown>,
  scope: JobReadScope
): boolean {
  if (
    (scope.categoryScope === 'allowlist' && !scope.categories.size) ||
    !isFirestoreDocumentId(id)
  )
    return false
  if (data.status !== 'open' || data.visibility !== 'public') return false

  return isFirestoreDocumentId(data.source_app_id) &&
    isCategoryId(data.category_id) &&
    (scope.categoryScope === 'all' || scope.categories.has(data.category_id)) &&
    (scope.tenantAppId === null || data.source_app_id === scope.tenantAppId)
}
