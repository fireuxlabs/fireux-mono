// packages/extensions/fireux-blogs/entities/BlogPost/server/create.ts
import { FieldValue, type Firestore, type Transaction } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { BlogPostCreate } from '../shared/blog-post.model'
import { checkBlogSlug, readBlogDraft } from './input'

export async function createBlogPost(
  db: Firestore, transaction: Transaction, appId: string, uid: string, input: BlogPostCreate,
) {
  checkBlogSlug(input?.slug)
  const { slug, ...fields } = input
  const draft = readBlogDraft(slug, fields)
  const reference = db.collection('blogs').doc(slug)
  if ((await transaction.get(reference)).exists) {
    throw createError({ statusCode: 409, statusMessage: 'BlogPost slug in use' })
  }
  const stamp = { at: FieldValue.serverTimestamp(), by: uid, app_id: appId }
  transaction.create(reference, {
    ...draft, source_app_id: appId, publication_scope: 'app', created: stamp, updated: stamp,
  })
  return { id: slug, ...draft }
}
