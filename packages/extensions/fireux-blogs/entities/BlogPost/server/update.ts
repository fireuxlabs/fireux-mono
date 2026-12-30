// packages/extensions/fireux-blogs/entities/BlogPost/server/update.ts
import { FieldValue } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import type { BlogPostUpdate } from '../shared/blog-post.model'
import { requireBlogAdmin } from './create'
import { checkBlogSlug, readBlogDraft } from './input'

export async function updateBlogPost(event: H3Event, uid: string, id: string, input: BlogPostUpdate) {
  checkBlogSlug(id)
  const db = useFirestoreServer(event)
  const reference = db.collection('blogs').doc(id)

  return db.runTransaction(async transaction => {
    const appId = await requireBlogAdmin(event, uid, transaction)
    const current = (await transaction.get(reference)).data()
    if (current?.source_app_id !== appId || current.visibility !== 'app' || current.slug !== id) {
      throw createError({ statusCode: 404 })
    }
    const draft = readBlogDraft(id, input, current)
    const changes = Object.fromEntries(Object.entries(draft).filter(([key]) => Object.hasOwn(input, key)))
    transaction.update(reference, {
      ...changes, readingTime: draft.readingTime,
      updated: { at: FieldValue.serverTimestamp(), by: uid, app_id: appId },
    })
    return { id, ...draft }
  })
}
