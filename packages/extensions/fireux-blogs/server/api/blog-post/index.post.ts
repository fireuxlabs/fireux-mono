// packages/extensions/fireux-blogs/server/api/blog-post/index.post.ts
import { createError, defineEventHandler, readBody, setResponseHeader, setResponseStatus } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { createBlogPost } from '../../../entities/BlogPost/server/create'
import type { BlogPostCreate } from '../../../entities/BlogPost/shared/blog-post.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const input = await readBody<BlogPostCreate>(event)
  const db = useFirestoreServer(event)
  const saved = await db.runTransaction(async transaction => {
    const { app, member } = await readAppParticipation(event, uid, transaction)
    if (member?.get('role') !== 'admin') throw createError({ statusCode: 403 })
    return createBlogPost(db, transaction, app.id, uid, input)
  })
  setResponseStatus(event, 201)
  return saved
})
