// packages/extensions/fireux-blogs/entities/BlogPost/server/read.ts
import type { DocumentSnapshot, Firestore } from 'firebase-admin/firestore'
import { createError } from 'h3'
import type { BlogPostRead } from '../shared/blog-post.model'
import { excerpt, publishedBlogPost, type BlogRuntimeScope } from './projection'

const fields = [
  'visibility', 'source_app_id', 'slug', 'title', 'content', 'metaDescription', 'author.display_name',
  'type', 'featuredImage', 'featuredImageAlt', 'socialImage', 'sproochli',
]

function toBlogPostRead(doc: DocumentSnapshot, scope: BlogRuntimeScope): BlogPostRead | undefined {
  const post = publishedBlogPost(doc.id, doc.data() ?? {}, scope)
  if (!post) return
  const { title, content, metaDescription, featuredImage, featuredImageAlt } = post.localized.fields
  return {
    id: doc.id,
    name: title,
    description: metaDescription || excerpt(content),
    slug: post.slug,
    language: post.localized.language,
    type: post.type,
    featuredImage,
    featuredImageAlt,
  }
}

export async function readBlogPostCollection(db: Firestore, scope: BlogRuntimeScope) {
  const { docs } = await db.collection('blogs').where('visibility', '==', 'public')
    .select(...fields).limit(240).get()
  return docs.map(doc => toBlogPostRead(doc, scope)).filter(record => record !== undefined).slice(0, 24)
}

export async function readBlogPostDetail(db: Firestore, id: string, scope: BlogRuntimeScope) {
  const [doc] = await db.getAll(db.collection('blogs').doc(id), { fieldMask: fields })
  const record = doc && toBlogPostRead(doc, scope)
  if (!record) throw createError({ statusCode: 404 })
  return record
}
