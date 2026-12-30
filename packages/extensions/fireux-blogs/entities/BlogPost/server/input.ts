// packages/extensions/fireux-blogs/entities/BlogPost/server/input.ts
import { createError } from 'h3'
import { buildBlogEditorialUpdate } from '../../../src/runtime/blog/utils/blog-editor'
import { normalizeBlogPost } from '../../../src/runtime/blog/utils/normalize-blog-post'
import { record } from './projection'

const reserved = ['new', 'create', 'edit', 'delete', 'settings', 'me', 'admin', 'diagnostics', 'api']
const fields = [
  'title', 'content', 'metaDescription', 'author', 'editorial_review', 'type', 'keywords', 'tags',
  'canonicalUrl', 'featuredImage', 'featuredImageAlt', 'socialImage', 'cta_link', 'cta_text', 'product_id',
] as const

function invalid(): never {
  throw createError({ statusCode: 400, statusMessage: 'Invalid BlogPost draft.' })
}

export function checkBlogSlug(id: string) {
  if (!isFirestoreDocumentId(id) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || reserved.includes(id)) invalid()
}

export function readBlogDraft(id: string, input: unknown, current?: Record<string, unknown>) {
  const patch = record(input)
  const keys = Object.keys(patch)
  if (!keys.length || keys.some(key => !fields.includes(key as typeof fields[number]))) invalid()
  const source = { ...current, ...patch }
  if (source.type !== undefined && source.type !== 'article' && source.type !== 'product') invalid()

  for (const field of fields) {
    const value = source[field]
    if (field === 'author' || field === 'editorial_review' || value === undefined) continue
    if (field === 'keywords' || field === 'tags') {
      if (!Array.isArray(value) || value.length > 30 || value.some(tag => typeof tag !== 'string' || tag.length > 120)) invalid()
    } else if (typeof value !== 'string') invalid()
  }

  const author = record(source.author)
  if (typeof author.display_name !== 'string' || !author.display_name.trim() || author.display_name.trim().length > 120 ||
    Object.values(author).some(value => typeof value !== 'string')) invalid()
  const review = record(source.editorial_review)
  if ((review.source_kind !== 'human' && review.source_kind !== 'ai-assisted') ||
    review.privacy_reviewed !== true || review.facts_reviewed !== true || review.names_approved !== true) invalid()

  const post = normalizeBlogPost(id, source)!
  const editorial = {
    source_kind: review.source_kind,
    privacy_reviewed: review.privacy_reviewed,
    facts_reviewed: review.facts_reviewed,
    names_approved: review.names_approved,
  } as const
  try {
    const checked = buildBlogEditorialUpdate(post, post, editorial)
    const draft = Object.fromEntries(fields.map(key => [key, post[key]]))
    return { ...draft, ...checked, slug: id, visibility: 'app' as const }
  } catch (error) {
    throw createError({ statusCode: 400, statusMessage: error instanceof Error ? error.message : 'Invalid editorial review.' })
  }
}
