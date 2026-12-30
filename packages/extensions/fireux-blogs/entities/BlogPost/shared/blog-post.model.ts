// packages/extensions/fireux-blogs/entities/BlogPost/shared/blog-post.model.ts
export type BlogPost = {
  name: string
  description: string
  slug: string
  language: string
  type: 'article' | 'product'
  featuredImage: string
  featuredImageAlt: string
}

export type BlogPostRead = BlogPost & {
  id: string
}
