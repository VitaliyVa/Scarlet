import { type BlogPostFull } from '@/shared/types/blog'
import { BlogCategory } from '@/shared/types/blog'
import postDetail1 from '@/shared/assets/images/blog/post-detail-1.png'
import postDetail2 from '@/shared/assets/images/blog/post-detail-2.png'
import postDetail3 from '@/shared/assets/images/blog/post-detail-3.png'

/**
 * Mock data for full blog post with content
 * In the future, this will be replaced with data from backend API
 */
export const mockBlogPostFull: BlogPostFull = {
  id: 1,
  titleKey: 'winterTrends2025',
  excerptKey: 'winterTrendsExcerpt',
  category: BlogCategory.HAIR_CARE,
  date: '2025-12-08',
  image: postDetail1,
  slug: 'hair-trends-winter-2025',
  author: 'Oksana Savaryn',
  readTime: 5,
  contentSections: [
    {
      heading: 'Trend 1: 90s Inspo',
      text: 'This winter, nostalgic 90s haircuts are the way to go. If you can believe it, "The Rachel" is back! Well, an updated version of it, focusing on luscious layers that add volume and texture in a more subtle way. To perfect the look, pull half of your hair back into a claw clip and allow the front pieces to gently fall to frame your face.',
    },
    {
      heading: 'Trend 2: Rich Colours',
      text: "Going darker for winter isn't new but nowadays, we're moving away from the ashy tones and diving right into warm, rich coppers and chocolates. Even adding low-lights to your summer beach blonde can infuse your look with dimension and warm up the tone of your hair. The cozy colour palette of warm coppers and chocolates will go perfectly with your favourite cashmere sweater and oat milk latte.",
    },
    {
      heading: 'Trend 3: Sleek and Healthy',
      text: 'Keeping on top of dryness and frizz is a constant battle in the winter. Luckily, we have a few solutions for you! Mood Swing by R+Co will protect your hair for straight styles and ensure your look lasts through the day. For curly hair, Balmain Curl Cream is the holy grail for soft, defined, healthy-looking curls. We also just added a new treatment service to our menu, a leveled-up K18 experience that includes their Peptide Prep Pro Chelating Complex. Adding this to your K18 treatment in the salon removes metal and mineral buildup from the hair so that K18 can work its magic even better than before – which is perfect to protect your hair against dryness all winter long.',
    },
    {
      heading: 'Trend 4: 90s Inspo',
      text: 'This winter, nostalgic 90s haircuts are the way to go. If you can believe it, "The Rachel" is back! Well, an updated version of it, focusing on luscious layers that add volume and texture in a more subtle way. To perfect the look, pull half of your hair back into a claw clip and allow the front pieces to gently fall to frame your face.',
    },
    {
      heading: 'Trend 5: Rich Colours',
      text: "Going darker for winter isn't new but nowadays, we're moving away from the ashy tones and diving right into warm, rich coppers and chocolates. Even adding low-lights to your summer beach blonde can infuse your look with dimension and warm up the tone of your hair. The cozy colour palette of warm coppers and chocolates will go perfectly with your favourite cashmere sweater and oat milk latte.",
    },
  ],
  images: [postDetail1, postDetail2, postDetail3],
  metaDescription:
    'Discover the top hair trends for Winter 2025, from nostalgic 90s hairstyles to rich warm colors. Expert tips from Scarlett O\'Hair Salon.',
  keywords: [
    'hair trends 2025',
    'winter hair',
    '90s hairstyles',
    'hair color trends',
    'hair care winter',
    'Toronto hair salon',
  ],
}

/**
 * Helper function to get blog post by slug
 * In the future, this will be replaced with API call
 */
export function getBlogPostBySlug(slug: string): BlogPostFull | null {
  // For now, return mock data for any slug
  // In the future: return await fetch(`/api/blog/${slug}`)
  return { ...mockBlogPostFull, slug }
}

