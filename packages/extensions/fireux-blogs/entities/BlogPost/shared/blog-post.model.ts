// packages/extensions/fireux-blogs/entities/BlogPost/shared/blog-post.model.ts
export type BlogPost = {
  slug: string
  title: string
  content: string
  metaDescription: string
  author: BlogAuthor
  editorial_review: BlogEditorialReview
  type: 'article' | 'product'
  keywords: string[]
  tags: string[]
  canonicalUrl: string
  featuredImage: string
  featuredImageAlt: string
  socialImage: string
  cta_link: string
  cta_text: string
  product_id: string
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

export type BlogPostRead = {
  id: string
  name: string
  description: string
  slug: string
  language: string
  type: BlogPost['type']
  featuredImage: string
  featuredImageAlt: string
}

export type BlogPostUpdate = Partial<Omit<BlogPostCreate, 'slug'>>

export type BlogAuthor = {
  id: string
  display_name: string
  avatar: string
  handle?: string
}

export type BlogEditorialReview = {
  source_kind: 'human' | 'ai-assisted'
  privacy_reviewed: boolean
  facts_reviewed: boolean
  names_approved: boolean
}
