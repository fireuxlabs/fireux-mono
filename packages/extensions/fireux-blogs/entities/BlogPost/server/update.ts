// packages/extensions/fireux-blogs/entities/BlogPost/server/update.ts
import { FieldValue, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { BlogPostUpdate } from '../shared/blog-post.model'
import { checkBlogSlug, readBlogDraft } from './input'

export async function updateBlogPost(db: Firestore, actor: { appId: string; uid: string }, id: string, input: BlogPostUpdate) {
  if (!isFirestoreDocumentId(actor.appId) || !isFirestoreDocumentId(actor.uid)) throw createError({ statusCode: 400 })
  checkBlogSlug(id)
  const reference = db.collection('blogs').doc(id)

  return db.runTransaction(async transaction => {
    const current = (await transaction.get(reference)).data()
    if (current?.source_app_id !== actor.appId || current.visibility !== 'app' || current.slug !== id) {
      throw createError({ statusCode: 404 })
    }
    const draft = readBlogDraft(id, input, current)
    const changes = Object.fromEntries(Object.entries(draft).filter(([key]) => Object.hasOwn(input, key)))
    transaction.update(reference, {
      ...changes, readingTime: draft.readingTime,
      updated: { at: FieldValue.serverTimestamp(), by: actor.uid, app_id: actor.appId },
    })
    return { id, ...draft }
  })
}
