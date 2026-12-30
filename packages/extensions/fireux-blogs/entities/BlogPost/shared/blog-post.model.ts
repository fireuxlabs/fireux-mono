// packages/extensions/fireux-blogs/entities/BlogPost/shared/blog-post.model.ts
import type { BlogAuthor, BlogEditorialReview } from '../../../src/runtime/blog/models/blogPost.model'

export type BlogPost = {
  name: string
  description: string
  slug: string
  language: string
  type: 'article' | 'product'
  featuredImage: string
  featuredImageAlt: string
}

export type BlogPostCreate = {
  slug: string
  title: string
  content: string
  metaDescription?: string
  author: BlogAuthor
  editorial_review: BlogEditorialReview
  type?: BlogPost['type']
  keywords?: string[]
  tags?: string[]
  canonicalUrl?: string
  featuredImage?: string
  featuredImageAlt?: string
  socialImage?: string
  cta_link?: string
  cta_text?: string
  product_id?: string
}

export type BlogPostRead = BlogPost & {
  id: string
}

export type BlogPostUpdate = Partial<Omit<BlogPostCreate, 'slug'>>
