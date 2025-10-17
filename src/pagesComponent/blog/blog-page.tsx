import { Main } from '@/shared/ui/base'
import { type Locale } from '@/shared/config/i18n'
import { useServerTranslation } from '@/shared/lib/i18n'
import { HeroBlogSection } from './HeroBlogSection'
import { BlogPostsSection } from './BlogPostsSection'
import { ConsultationSection, ContactSection, VerticalLines } from '../home'

interface BlogPageProps {
  locale: Locale
  page?: number
}

export async function BlogPage({ locale, page = 1 }: BlogPageProps) {
  const { t } = await useServerTranslation(locale, 'blog')

  return (
    <Main className="min-h-screen">
      <VerticalLines />
      {/* Hero Section */}
      <HeroBlogSection title={t('hero.title')} description={t('hero.description')} />

      {/* Blog Posts Section */}
      <BlogPostsSection locale={locale} page={page} />

      <ConsultationSection locale={locale} />
    </Main>
  )
}
