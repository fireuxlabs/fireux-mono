// packages/extensions/fireux-blogs/entities/BlogPost/server/create.ts
import { FieldValue, GrpcStatus, type Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { BlogPostCreate } from '../shared/blog-post.model'
import { checkBlogSlug, readBlogDraft } from './input'

export async function createBlogPost(db: Firestore, actor: { appId: string; uid: string }, input: BlogPostCreate) {
  if (!isFirestoreDocumentId(actor.appId) || !isFirestoreDocumentId(actor.uid)) throw createError({ statusCode: 400 })
  checkBlogSlug(input?.slug)
  const { slug, ...fields } = input
  const draft = readBlogDraft(slug, fields)
  const stamp = { at: FieldValue.serverTimestamp(), by: actor.uid, app_id: actor.appId }
  try {
    await db.collection('blogs').doc(slug).create({
      ...draft, source_app_id: actor.appId, publication_scope: 'app', created: stamp, updated: stamp,
    })
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === GrpcStatus.ALREADY_EXISTS) {
      throw createError({ statusCode: 409, statusMessage: 'BlogPost slug in use' })
    }
    throw error
  }
  return { id: slug, ...draft }
}
