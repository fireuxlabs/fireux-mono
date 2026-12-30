// packages/extensions/fireux-blogs/entities/BlogPost/server/scope.ts
import { getQuery, type H3Event } from 'h3'
import { languageCode, record, strings, text, type BlogRuntimeScope } from './projection'

export function readBlogRuntimeScope(event: H3Event): BlogRuntimeScope | null {
  const runtime = useRuntimeConfig(event)
  const fireux = (runtime.public?.fireux ?? {}) as Record<string, unknown>
  const blogs = record(fireux.blogs)
  const role = text(fireux.role, 40)
  const ecosystemId = text(runtime.fireux?.ecosystemId, 120)
  const appId = text(fireux.appId, 1_500)
  return blogReadScope(role, ecosystemId, appId, blogs, getQuery(event).language)
}

export function blogReadScope(
  role: string, ecosystemId: string, appId: string, blogs: Record<string, unknown>, languageQuery: unknown,
): BlogRuntimeScope | null {
  const configuredLanguages = strings(blogs.languages, 20, 24)
    .map(languageCode)
    .filter(Boolean)
  const defaultLanguage = languageCode(blogs.defaultLanguage)
  const requestedLanguage = languageCode(languageQuery)
  const language =
    requestedLanguage &&
    (!configuredLanguages.length ||
      configuredLanguages.includes(requestedLanguage))
      ? requestedLanguage
      : defaultLanguage
  if (
    !ecosystemId ||
    !['global', 'tenant', 'standalone'].includes(role) ||
    (role === 'tenant' && !isFirestoreDocumentId(appId))
  )
    return null

  return { ecosystemId, language }
}
