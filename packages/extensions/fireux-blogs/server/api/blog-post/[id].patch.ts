// packages/extensions/fireux-blogs/server/api/blog-post/[id].patch.ts
import { createError, defineEventHandler, getRouterParam, readBody, setResponseHeader } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import { updateBlogPost } from '../../../entities/BlogPost/server/update'
import type { BlogPostUpdate } from '../../../entities/BlogPost/shared/blog-post.model'

export default defineEventHandler(async event => {
  requireFirebaseEmulators(event)
  setResponseHeader(event, 'Cache-Control', 'private, no-store')
  const { uid } = await requireFirebaseUser(event)
  const id = getRouterParam(event, 'id', { decode: true })
  if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
  const input = await readBody<BlogPostUpdate>(event)
  const db = useFirestoreServer(event)
  return db.runTransaction(async transaction => {
    const { app, member } = await readAppParticipation(event, uid, transaction)
    if (member?.get('role') !== 'admin') throw createError({ statusCode: 403 })
    return updateBlogPost(db, transaction, app.id, uid, id, input)
  })
})
