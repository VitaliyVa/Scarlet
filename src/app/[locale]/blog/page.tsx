import { BlogPage } from '@/pagesComponent/blog'
import { BlogMetadata } from '@/shared/config/seo'
import { type Locale } from '@/shared/config/i18n'

export const metadata = BlogMetadata

interface BlogProps {
  params: Promise<{
    locale: Locale
  }>
  searchParams: Promise<{
    page?: string
  }>
}

export default async function Blog({ params, searchParams }: BlogProps) {
  const { locale } = await params
  const { page: pageParam } = await searchParams
  const page = Number(pageParam) || 1
  
  return <BlogPage locale={locale} page={page} />
}

