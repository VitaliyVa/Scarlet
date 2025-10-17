import { BlogCategory, type BlogPost } from '@/shared/types/blog'
import postSample1 from '@/shared/assets/images/blog/post-sample-1.png'
import postSample2 from '@/shared/assets/images/blog/post-sample-2.png'
import postSample3 from '@/shared/assets/images/blog/post-sample-3.png'

/**
 * Mock data for blog posts
 * In the future, this will be replaced with data from backend API
 */
export const blogPostsData: BlogPost[] = [
  {
    id: 1,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample1,
    slug: 'hair-trends-winter-2025',
    author: 'Oksana Savaryn',
    readTime: 5,
  },
  {
    id: 2,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample2,
    slug: 'hair-care-winter-tips',
    author: 'Oksana Savaryn',
    readTime: 5,
  },
  {
    id: 3,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample3,
    slug: 'winter-hair-protection',
    author: 'Oksana Savaryn',
    readTime: 5,
  },
  {
    id: 4,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample1,
    slug: 'best-winter-hair-products',
    author: 'Oksana Savaryn',
    readTime: 7,
  },
  {
    id: 5,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample2,
    slug: 'dry-hair-solutions',
    author: 'Oksana Savaryn',
    readTime: 6,
  },
  {
    id: 6,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample3,
    slug: 'scalp-care-winter',
    author: 'Oksana Savaryn',
    readTime: 4,
  },
  {
    id: 7,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample1,
    slug: 'winter-hair-styling',
    author: 'Oksana Savaryn',
    readTime: 5,
  },
  {
    id: 8,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample2,
    slug: 'moisture-retention-tips',
    author: 'Oksana Savaryn',
    readTime: 6,
  },
  {
    id: 9,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample3,
    slug: 'winter-hair-colors',
    author: 'Oksana Savaryn',
    readTime: 8,
  },
  {
    id: 10,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample1,
    slug: 'indoor-heating-hair-damage',
    author: 'Oksana Savaryn',
    readTime: 5,
  },
  {
    id: 11,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample2,
    slug: 'winter-haircuts-trends',
    author: 'Oksana Savaryn',
    readTime: 7,
  },
  {
    id: 12,
    titleKey: 'winterTrends2025',
    excerptKey: 'winterTrendsExcerpt',
    category: BlogCategory.HAIR_CARE,
    date: '2025-12-08',
    image: postSample3,
    slug: 'hair-masks-winter',
    author: 'Oksana Savaryn',
    readTime: 6,
  },
]

/**
 * Helper function to get paginated blog posts
 * In the future, this will be replaced with API call
 */
export function getBlogPosts(
  page: number = 1,
  perPage: number = 9,
): {
  posts: BlogPost[]
  total: number
  page: number
  perPage: number
  totalPages: number
} {
  const total = blogPostsData.length
  const totalPages = Math.ceil(total / perPage)
  const startIndex = (page - 1) * perPage
  const endIndex = startIndex + perPage
  const posts = blogPostsData.slice(startIndex, endIndex)

  return {
    posts,
    total,
    page,
    perPage,
    totalPages,
  }
}

