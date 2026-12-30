// packages/extensions/fireux-blogs/src/runtime/blog/models/blogPost.model.ts
import type { BlogPost as AuthoredBlogPost } from '../../../../entities/BlogPost/shared/blog-post.model'

export type { BlogAuthor, BlogEditorialReview } from '../../../../entities/BlogPost/shared/blog-post.model'

type BlogTimestamp = { seconds: number; nanoseconds: number }
type BlogAudit = {
  created: { at: BlogTimestamp; by?: string; app_id?: string }
  updated: { at: BlogTimestamp; by?: string }
}

export type BlogPostType = AuthoredBlogPost['type']
export type BlogPublicationScope = 'app' | 'ecosystem'
export type BlogVisibility = 'app' | 'public'
export type BlogPostTranslationStatus = 'draft' | 'review' | 'approved' | 'archived'
export type BlogPostTranslation = { status: BlogPostTranslationStatus; title: string; content: string; metaDescription?: string; keywords?: string[]; tags?: string[]; featuredImage?: string; featuredImageAlt?: string; socialImage?: string; readingTime?: string; cta_text?: string; provenance?: { reviewed_by?: string; reviewed_at?: BlogTimestamp } }
export type BlogPostSproochliAttachment = { default_language: string; translations: Record<string, BlogPostTranslation> }

export type BlogPost = AuthoredBlogPost & BlogAudit & {
  id: string
  source_app_id: string
  visibility: BlogVisibility
  publication_scope: BlogPublicationScope
  readingTime: string
  sproochli?: BlogPostSproochliAttachment
}

export type BlogPostFeedReference = { kind: 'blog-post'; slug: string }
