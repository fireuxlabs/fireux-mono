// packages/extensions/fireux-blogs/server/api/blog-post/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { updateBlogPost } from '../../../entities/BlogPost/server/update'
import type { BlogPostUpdate } from '../../../entities/BlogPost/shared/blog-post.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  return updateBlogPost(event, uid, id, await readBody<BlogPostUpdate>(event))
})
