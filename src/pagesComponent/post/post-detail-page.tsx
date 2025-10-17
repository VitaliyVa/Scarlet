import { Main } from '@/shared/ui/base'
import { type Locale } from '@/shared/config/i18n'
import { type BlogPostFull } from '@/shared/types/blog'
import { PostDetailSection } from './PostDetailSection'
import { ConsultationSection } from '../home'

interface PostDetailPageProps {
  locale: Locale
  post: BlogPostFull
}

export async function PostDetailPage({ locale, post }: PostDetailPageProps) {
  return (
    <Main className="min-h-screen">
      {/* Post Detail Section */}
      <PostDetailSection locale={locale} post={post} />

    </Main>
  )
}

