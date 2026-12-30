// packages/extensions/fireux-blogs/server/api/blog-post/index.post.ts
import { defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { createBlogPost } from '../../../entities/BlogPost/server/create'
import type { BlogPostCreate } from '../../../entities/BlogPost/shared/blog-post.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const saved = await createBlogPost(event, uid, await readBody<BlogPostCreate>(event))
  setResponseStatus(event, 201)
  return saved
})
