import { type StaticImageData } from 'next/image'

export enum BlogCategory {
  HAIR_CARE = 'hair-care',
  STYLING = 'styling',
  TRENDS = 'trends',
  TIPS = 'tips',
}

export interface BlogPost {
  id: string | number
  titleKey: string
  excerptKey: string
  category: BlogCategory
  date: string // ISO format
  image: StaticImageData
  slug: string
  author?: string
  readTime?: number // in minutes
}

export interface BlogPostContent {
  heading: string
  text: string
}

export interface BlogPostFull extends BlogPost {
  contentSections: BlogPostContent[]
  images: StaticImageData[]
  metaDescription?: string
  keywords?: string[]
}

export interface BlogPostsResponse {
  posts: BlogPost[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

