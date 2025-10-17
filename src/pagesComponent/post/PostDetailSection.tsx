import { Section } from '@/shared/ui/base'
import Link from 'next/link'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
import { HairCareIcon } from '@/shared/assets/icons/HairCareIcon'
import { type Locale } from '@/shared/config/i18n'
import { useServerTranslation } from '@/shared/lib/i18n'
import { type BlogPostFull } from '@/shared/types/blog'
import { PostImagesSlider } from './PostImagesSlider'
import { RecentPostsSection } from './RecentPostsSection'
import { getLocalizedUrl } from '@/shared/config/site'

interface PostDetailSectionProps {
  locale: Locale
  post: BlogPostFull
}

export async function PostDetailSection({ locale, post }: PostDetailSectionProps) {
  const { t } = await useServerTranslation(locale, 'blog')

  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  return (
    <Section className="bg-white py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <article className="flex flex-col gap-[52px] lg:flex-row lg:items-start">
          {/* Left Column - Article Content */}
          <div className="flex w-full flex-col gap-10 lg:w-[calc(100%-390px)]">
            {/* Header */}
            <header className="flex flex-col gap-2.5">
              {/* Category and Date */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-1">
                  <HairCareIcon className="h-5 w-5 text-dark" />
                  <span className="font-radio-canada text-[16px] font-medium leading-normal text-dark">
                    {t('categories.hairCare')}
                  </span>
                </div>
                <time
                  dateTime={post.date}
                  className="overflow-hidden text-ellipsis whitespace-nowrap font-radio-canada text-[16px] font-normal leading-normal text-dark"
                >
                  {formatDate(post.date)}
                </time>
              </div>

              {/* Title with Back Button */}
              <div className="flex items-center gap-2.5">
                <Link
                  href={getLocalizedUrl('/blog', locale)}
                  className="flex h-[42px] w-[42px] shrink-0 rotate-180 scale-y-[-100%] items-center justify-center text-dark transition-opacity hover:opacity-70"
                  aria-label="Back to blog"
                >
                  <ArrowRight className="h-full w-full" />
                </Link>
                <h1 className="flex-1 font-radio-canada text-[32px] font-normal leading-normal text-dark md:text-[60px]">
                  {t(`posts.${post.titleKey}`)}
                </h1>
              </div>
            </header>

            {/* Post Images - Mobile Only (under title) */}
            <div className="lg:hidden">
              <PostImagesSlider images={post.images} alt={t(`posts.${post.titleKey}`)} uniqueKey="mobile-main" />
            </div>

            {/* Content Sections */}
            <div className="flex flex-col gap-10">
              {post.contentSections.map((section, index) => (
                <section key={index} className="flex flex-col gap-[18px]">
                  <h2 className="font-radio-canada text-[28px] font-medium leading-normal text-black">
                    {section.heading}
                  </h2>
                  <p className="font-inter text-[16px] font-normal leading-normal text-black">
                    {section.text}
                  </p>
                </section>
              ))}
            </div>
          </div>

          {/* Right Column - Images and Recent Posts - Desktop Only */}
          <aside className="hidden w-full flex-col gap-10 lg:flex lg:w-[390px]">
            {/* Post Images */}
            <PostImagesSlider images={post.images} alt={t(`posts.${post.titleKey}`)} uniqueKey="desktop-main" />

            {/* Recent Posts */}
            <RecentPostsSection locale={locale} currentPostSlug={post.slug} />
          </aside>

          {/* Recent Posts - Mobile Only (after content) */}
          <div className="lg:hidden">
            <RecentPostsSection locale={locale} currentPostSlug={post.slug} />
          </div>
        </article>
      </div>
    </Section>
  )
}

