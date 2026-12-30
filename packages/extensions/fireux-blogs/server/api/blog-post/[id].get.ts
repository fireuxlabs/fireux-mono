// packages/extensions/fireux-blogs/server/api/blog-post/[id].get.ts
import { createError, defineEventHandler, getRouterParam } from 'h3'
import { readBlogPostDetail } from '../../../entities/BlogPost/server/read'
import { readBlogRuntimeScope } from '../../../entities/BlogPost/server/scope'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const scope = readBlogRuntimeScope(event)
  if (!scope) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readBlogPostDetail(db, id, scope)
})
