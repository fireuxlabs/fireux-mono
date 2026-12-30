// packages/extensions/fireux-blogs/src/runtime/blog/server/read.ts
import { useRuntimeConfig } from '#imports'
import { getQuery, type H3Event } from 'h3'
import { blogReadScope } from '../../../../entities/BlogPost/server/scope'
import { excerpt, httpsUrl, publishedBlogPost, record, text, type BlogRuntimeScope } from '../../../../entities/BlogPost/server/projection'
import type {
  BlogDirectoryEntry,
  BlogDetail,
} from '../models/blog-directory.model.ts'

export function readBlogRuntimeScope(event: H3Event) {
  const fireux = record(useRuntimeConfig(event).public?.fireux)
  return blogReadScope(
    text(fireux.role, 40), text(fireux.ecosystemId, 120), text(fireux.id, 1_500),
    record(fireux.blogs), getQuery(event).language,
  )
}

export function projectBlogDetail(
  id: string,
  data: Record<string, unknown>,
  scope: BlogRuntimeScope
): BlogDetail | null {
  const post = publishedBlogPost(id, data, scope)
  if (!post) return null
  const { slug, localized, author, displayName, type } = post
  const {
    title,
    content,
    metaDescription,
    keywords,
    tags,
    featuredImage,
    featuredImageAlt,
    socialImage,
    readingTime,
    cta_text,
  } = localized.fields
  const avatar = httpsUrl(author.avatar)
  const handle = text(author.handle, 120)
  return {
    id,
    slug,
    visibility: 'public',
    language: localized.language,
    available_languages: localized.availableLanguages,
    title,
    content,
    metaDescription,
    author: {
      display_name: displayName,
      ...(avatar ? { avatar } : {}),
      ...(handle ? { handle } : {}),
    },
    keywords,
    tags,
    canonicalUrl: httpsUrl(data.canonicalUrl),
    featuredImage,
    featuredImageAlt,
    socialImage,
    readingTime,
    cta_link: httpsUrl(data.cta_link),
    cta_text,
    type,
    product_id: text(data.product_id, 1_500),
  }
}

export function projectBlogDirectoryEntry(
  id: string,
  data: Record<string, unknown>,
  scope: BlogRuntimeScope
): BlogDirectoryEntry | null {
  const post = projectBlogDetail(id, data, scope)
  if (!post) return null

  const { content, ...indexPost } = post
  return {
    ...indexPost,
    excerpt: post.metaDescription || excerpt(content),
  }
}
