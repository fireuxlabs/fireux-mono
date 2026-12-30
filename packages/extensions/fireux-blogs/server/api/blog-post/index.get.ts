// packages/extensions/fireux-blogs/server/api/blog-post/index.get.ts
import { createError, defineEventHandler } from 'h3'
import { readBlogPostCollection } from '../../../entities/BlogPost/server/read'
import { readBlogRuntimeScope } from '../../../entities/BlogPost/server/scope'

export default defineEventHandler((event) => {
  const scope = readBlogRuntimeScope(event)
  if (!scope) throw createError({ statusCode: 404 })
  const { db } = useFirestoreRead(event)
  return readBlogPostCollection(db, scope)
})
