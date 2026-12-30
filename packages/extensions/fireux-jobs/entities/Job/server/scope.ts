// packages/extensions/fireux-jobs/entities/Job/server/scope.ts
export type JobReadScope = {
  categoryScope: 'all' | 'allowlist'
  categories: ReadonlySet<string>
  tenantAppId: string | null
}

const text = (value: unknown, maxLength: number) =>
  typeof value === 'string' && value.trim().length <= maxLength
    ? value.trim()
    : ''

const identifiers = (value: unknown) =>
  new Set(
    Array.isArray(value)
      ? value.map((entry) => text(entry, 120)).filter(Boolean)
      : []
  )

export function jobReadScope(role: unknown, appId: unknown, jobs: Record<string, unknown>): JobReadScope {
  const validRole = role === 'global' || role === 'tenant' || role === 'standalone'
  const eligible = validRole && (role !== 'tenant' || isFirestoreDocumentId(appId))
  return {
    categoryScope: eligible && jobs.categoryScope === 'all' ? 'all' : 'allowlist',
    categories: eligible ? identifiers(jobs.categories) : new Set<string>(),
    tenantAppId: role === 'tenant' && isFirestoreDocumentId(appId) ? appId : null,
  }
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

  const sourceAppId = text(data.source_app_id, 1_500)
  const categoryId = text(data.category_id, 120)
  return Boolean(
    isFirestoreDocumentId(sourceAppId) &&
      isFirestoreDocumentId(categoryId) &&
      (scope.categoryScope === 'all' || scope.categories.has(categoryId)) &&
      (scope.tenantAppId === null || sourceAppId === scope.tenantAppId)
  )
}
