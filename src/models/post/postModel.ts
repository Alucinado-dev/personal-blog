import type { ImageUrl, PostId, Slug } from '@/types/postTypes'

export type PostModel = {
  id: PostId
  title: string
  slug: Slug
  excerpt: string
  content: string
  coverImageUrl: ImageUrl
  published: boolean
  createdAt: Date
  updatedAt: Date
  author: string
}
