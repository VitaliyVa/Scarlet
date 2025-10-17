'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
import { ArrowLeft } from '@/shared/assets/icons/ArrowLeft'
import { HairCareIcon } from '@/shared/assets/icons/HairCareIcon'
import { type Locale } from '@/shared/config/i18n'
import { useTranslation } from '@/shared/lib/i18n/client'
import { getBlogPosts } from '../blog/blogPostsData'
import { getLocalizedUrl } from '@/shared/config/site'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { useRef } from 'react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface RecentPostsSectionProps {
  locale: Locale
  currentPostSlug?: string
}

export function RecentPostsSection({ locale, currentPostSlug }: RecentPostsSectionProps) {
  const { t } = useTranslation(locale, 'blog')
  const swiperRef = useRef<SwiperType | null>(null)
  
  // Get recent posts (exclude current post)
  const { posts } = getBlogPosts(1, 5)
  const recentPosts = posts.filter((post) => post.slug !== currentPostSlug).slice(0, 2)

  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <h2 className="font-radio-canada text-[28px] font-medium leading-normal text-black text-center">
        Recent Posts
      </h2>

      {/* Desktop View - Static Layout */}
      <div className="hidden md:flex flex-col gap-3.5">
        {recentPosts.map((post) => (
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
              <h3 className="font-radio-canada text-[20px] font-medium leading-normal text-[#0b0d13]">
                {t(`posts.${post.titleKey}`)}
              </h3>

              {/* Excerpt */}
              <p className="font-inter text-[12px] font-normal leading-normal text-black">
                {t(`posts.${post.excerptKey}`)}
              </p>

              {/* Meta Info */}
              <div className="flex w-full items-center justify-between">
                <div className="flex w-[71px] flex-col gap-1.5">
                  {/* Category */}
                  <div className="flex items-center gap-1">
                    <HairCareIcon className="h-3 w-3 text-[#0b0d13]" />
                    <span className="font-radio-canada text-[12px] font-medium leading-normal text-[#0b0d13]">
                      {t('categories.hairCare')}
                    </span>
                  </div>

                  {/* Date */}
                  <time
                    dateTime={post.date}
                    className="overflow-hidden text-ellipsis whitespace-nowrap font-radio-canada text-[12px] font-normal leading-normal text-[#282828]"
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

      {/* Mobile View - Slider */}
      <div className="md:hidden">
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{
              clickable: true,
              el: '.recent-posts-pagination',
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper
            }}
            className="w-full"
          >
            {recentPosts.map((post) => (
              <SwiperSlide key={post.id}>
                <Link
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
                  <div className="flex flex-1 flex-col gap-3.5">
                    {/* Title */}
                    <h3 className="font-radio-canada text-[20px] font-medium leading-normal text-[#0b0d13]">
                      {t(`posts.${post.titleKey}`)}
                    </h3>

                    {/* Excerpt */}
                    <p className="font-inter text-[12px] font-normal leading-normal text-black">
                      {t(`posts.${post.excerptKey}`)}
                    </p>

                    {/* Meta Info */}
                    <div className="flex w-full items-center justify-between">
                      <div className="flex w-[71px] flex-col gap-1.5">
                        {/* Category */}
                        <div className="flex items-center gap-1">
                          <HairCareIcon className="h-3 w-3 text-[#0b0d13]" />
                          <span className="font-radio-canada text-[12px] font-medium leading-normal text-[#0b0d13]">
                            {t('categories.hairCare')}
                          </span>
                        </div>

                        {/* Date */}
                        <time
                          dateTime={post.date}
                          className="overflow-hidden text-ellipsis whitespace-nowrap font-radio-canada text-[12px] font-normal leading-normal text-[#282828]"
                        >
                          {formatDate(post.date)}
                        </time>
                      </div>

                      {/* Arrow Icon */}
                      <ArrowRight className="h-6 w-6 shrink-0 text-dark" />
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Mobile Pagination & Navigation */}
          <div className="mt-6 flex items-center justify-center gap-8 text-dark">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              className="flex h-[28px] w-[28px] items-center justify-center transition-opacity hover:opacity-70"
              aria-label="Previous slide"
            >
              <ArrowLeft className="h-full w-full" />
            </button>
            <div className="recent-posts-pagination flex items-center gap-2.5 !w-auto" />
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              className="flex h-[28px] w-[28px] items-center justify-center transition-opacity hover:opacity-70"
              aria-label="Next slide"
            >
              <ArrowRight className="h-full w-full" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

