// packages/extensions/fireux-blogs/entities/BlogPost/server/create.ts
import { FieldValue, type Transaction } from 'firebase-admin/firestore'
import { createError, type H3Event } from 'h3'
import { readAppParticipation } from 'fireux-core/server/app-user'
import type { BlogPostCreate } from '../shared/blog-post.model'
import { checkBlogSlug, readBlogDraft } from './input'

export async function requireBlogAdmin(event: H3Event, uid: string, transaction: Transaction) {
  const { app, member } = await readAppParticipation(event, uid, transaction)
  if (member?.get('role') !== 'admin') throw createError({ statusCode: 403 })
  return app.id
}

export async function createBlogPost(event: H3Event, uid: string, input: BlogPostCreate) {
  checkBlogSlug(input?.slug)
  const { slug, ...fields } = input
  const draft = readBlogDraft(slug, fields)
  const db = useFirestoreServer(event)
  const reference = db.collection('blogs').doc(slug)
  return db.runTransaction(async transaction => {
    const appId = await requireBlogAdmin(event, uid, transaction)
    if ((await transaction.get(reference)).exists) {
      throw createError({ statusCode: 409, statusMessage: 'BlogPost slug in use' })
    }
    const stamp = { at: FieldValue.serverTimestamp(), by: uid, app_id: appId }
    transaction.create(reference, {
      ...draft, source_app_id: appId, publication_scope: 'app', created: stamp, updated: stamp,
    })
    return { id: slug, ...draft }
  })
}
