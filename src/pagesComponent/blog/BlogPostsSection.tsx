import { Section } from '@/shared/ui/base'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
import { HairCareIcon } from '@/shared/assets/icons/HairCareIcon'
import { type Locale } from '@/shared/config/i18n'
import { useServerTranslation } from '@/shared/lib/i18n'
import { getBlogPosts } from './blogPostsData'
import { getLocalizedUrl } from '@/shared/config/site'
import { BlogPagination } from './BlogPagination'

interface BlogPostsSectionProps {
  locale: Locale
  page?: number
}

export async function BlogPostsSection({ locale, page = 1 }: BlogPostsSectionProps) {
  const { t } = await useServerTranslation(locale, 'blog')
  const { posts, totalPages } = getBlogPosts(page, 9)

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
        <div className="flex flex-col gap-[60px]">
          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={getLocalizedUrl(`/blog/${post.slug}`, locale)}
                className="flex w-full gap-2.5 bg-white transition-opacity hover:opacity-80"
              >
                {/* Post Image */}
                <div className="relative h-[190px] w-[180px] shrink-0 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={t(`posts.${post.titleKey}`)}
                    fill
                    className="object-cover"
                    sizes="180px"
                  />
                </div>

                {/* Post Content */}
                <div className="flex w-[198px] flex-col gap-3.5">
                  {/* Title */}
                  <h3 className="font-radio-canada text-[20px] font-medium leading-normal text-dark">
                    {t(`posts.${post.titleKey}`)}
                  </h3>

                  {/* Excerpt */}
                  <p className="font-inter text-[12px] font-normal leading-normal text-dark">
                    {t(`posts.${post.excerptKey}`)}
                  </p>

                  {/* Meta Info */}
                  <div className="flex w-full items-center justify-between">
                    <div className="flex w-[71px] flex-col gap-1.5">
                      {/* Category */}
                      <div className="flex items-center gap-1">
                        <HairCareIcon className="h-3 w-3 text-dark" />
                        <span className="font-radio-canada text-[12px] font-medium leading-normal text-dark">
                          {t('categories.hairCare')}
                        </span>
                      </div>

                      {/* Date */}
                      <time
                        dateTime={post.date}
                        className="overflow-hidden text-ellipsis whitespace-nowrap font-radio-canada text-[12px] font-normal leading-normal text-dark"
                      >
                        {formatDate(post.date)}
                      </time>
                    </div>

                    {/* Arrow Icon */}
                    <ArrowRight className="h-6 w-6 shrink-0 text-dark" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && <BlogPagination currentPage={page} totalPages={totalPages} locale={locale} />}
        </div>
      </div>
    </Section>
  )
}

