import { PostDetailPage } from '@/pagesComponent/post'
import { generatePostMetadata } from '@/shared/config/seo'
import { getBlogPostBySlug } from '@/pagesComponent/post/postDetailData'
import { type Locale } from '@/shared/config/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

interface PostPageProps {
  params: Promise<{
    locale: Locale
    slug: string
  }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  // In the future: const post = await fetchPostFromAPI(slug)
  const post = getBlogPostBySlug(slug)
  
  if (!post) {
    return {}
  }
  
  return generatePostMetadata(
    post.metaDescription || `Read ${post.titleKey} on Scarlett O'Hair Blog`,
    post.contentSections[0]?.text || '',
  )
}

export default async function Post({ params }: PostPageProps) {
  const { slug, locale } = await params
  // In the future: const post = await fetchPostFromAPI(slug)
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return <PostDetailPage locale={locale} post={post} />
}

