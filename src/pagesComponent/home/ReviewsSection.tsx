'use client'

import { Section } from '@/shared/ui/base'
import { ArrowLeft } from '@/shared/assets/icons/ArrowLeft'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
import { AvatarIcon } from '@/shared/assets/icons/AvatarIcon'
import { StarIcon } from '@/shared/assets/icons/StarIcon'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { useRef } from 'react'
import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import reviewsImage from '@/shared/assets/images/home/reviews-heart-hair.png'

interface ReviewsSectionProps {
  locale: Locale
}

// Типи для майбутнього API
export interface Review {
  id: number | string
  author: string
  rating: number // 1-5
  text: string
  date?: string
  avatar?: string // URL аватара, якщо є
}

// Mock data - в майбутньому замінити на запит до API
const mockReviews: Review[] = [
  {
    id: 1,
    author: 'Julia M.',
    rating: 5,
    text: 'Absolutely love my color and cut! Oksana is a true artist who really understands what you want and delivers beyond expectations.',
    date: '2024-01-15',
  },
  {
    id: 2,
    author: 'Sarah K.',
    rating: 5,
    text: 'Best salon experience ever! The atmosphere is so welcoming and the results are always amazing. Highly recommend!',
    date: '2024-01-10',
  },
  {
    id: 3,
    author: 'Emily R.',
    rating: 5,
    text: 'I have been coming here for years and never disappointed. The team is professional, friendly, and talented.',
    date: '2024-01-05',
  },
  {
    id: 4,
    author: 'Maria L.',
    rating: 5,
    text: 'Fantastic service! My hair has never looked better. Thank you so much for the wonderful experience!',
    date: '2023-12-20',
  },
]

// Функція для обрізки тексту
const truncateText = (text: string, maxLength: number = 50): string => {
  if (text.length <= maxLength) return text
  return `${text.substring(0, maxLength)}...`
}

// Компонент зірок рейтингу
const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <StarIcon key={index} className={index < rating ? 'opacity-100' : 'opacity-30'} />
      ))}
    </div>
  )
}

// Компонент окремого відгуку
const ReviewCard = ({
  review,
  readMoreText,
  onReadMore,
}: {
  review: Review
  readMoreText: string
  onReadMore: () => void
}) => {
  const truncated = truncateText(review.text)
  const needsTruncation = review.text.length > 50

  return (
    <div className="flex flex-col gap-3.5">
      {/* Header з аватаром, ім'ям та рейтингом */}
      <div className="flex items-start gap-2">
        <AvatarIcon className="h-12 w-12 shrink-0" />
        <div className="flex flex-col gap-1.5">
          <h3 className="font-radio-canada text-[20px] font-medium leading-normal text-white">
            {review.author}
          </h3>
          <StarRating rating={review.rating} />
        </div>
      </div>

      {/* Текст відгуку */}
      <p className="font-inter text-[14px] font-normal leading-normal text-white">
        {truncated}
      </p>

      {/* Кнопка Read more */}
      {needsTruncation && (
        <button
          type="button"
          onClick={onReadMore}
          className="w-fit font-inter text-[14px] font-normal leading-normal text-white underline transition-opacity hover:opacity-70"
          style={{
            background: 'var(--gold)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {readMoreText}
        </button>
      )}
    </div>
  )
}

export function ReviewsSection({ locale }: ReviewsSectionProps) {
  const swiperRef = useRef<SwiperType | null>(null)
  const { t } = useTranslation(locale, 'home')

  const handleReadMore = (review: Review) => {
    // В майбутньому тут можна відкрити модалку або перейти на повну сторінку відгуку
    console.log('Read full review:', review)
    alert(`Full review from ${review.author}:\n\n${review.text}`)
  }

  return (
    <Section className="relative bg-dark py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-16 lg:gap-20">
          {/* Decorative Image - Hidden on mobile */}
          <div className="relative hidden h-[273px] w-[219px] shrink-0 overflow-hidden rounded-lg md:block">
            <Image
              src={reviewsImage}
              alt="Hair styling"
              fill
              className="object-cover"
              sizes="219px"
            />
          </div>

          {/* Reviews Content */}
          <div className="flex min-w-0 flex-1 flex-col gap-10 md:gap-12">
            {/* Header with Title and Navigation */}
            <div className="flex items-center justify-between">
              <h2 className="font-radio-canada text-[32px] font-medium leading-normal text-white md:text-[42px]">
                {t('reviews.title')}
                <span
                  className="bg-clip-text"
                  style={{
                    background: 'var(--gold)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {t('reviews.titleHighlight')}
                </span>
              </h2>

              {/* Custom Navigation Buttons - Desktop only */}
              <div className="hidden items-center gap-8 md:flex">
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slidePrev()}
                  className="flex h-[42px] w-[42px] items-center justify-center text-white transition-opacity hover:opacity-70"
                  aria-label="Previous slide"
                >
                  <ArrowLeft className="h-full w-full" />
                </button>
                <button
                  type="button"
                  onClick={() => swiperRef.current?.slideNext()}
                  className="flex h-[42px] w-[42px] items-center justify-center text-white transition-opacity hover:opacity-70"
                  aria-label="Next slide"
                >
                  <ArrowRight className="h-full w-full" />
                </button>
              </div>
            </div>

            {/* Reviews Slider */}
            <div className="relative">
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={20}
                slidesPerView={1.2}
                pagination={{
                  clickable: true,
                  el: '.reviews-pagination',
                }}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper
                }}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 24,
                  },
                }}
                className="w-full"
              >
              {mockReviews.map((review) => (
                <SwiperSlide key={review.id}>
                  <ReviewCard
                    review={review}
                    readMoreText={t('reviews.readMore')}
                    onReadMore={() => handleReadMore(review)}
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Mobile Pagination & Navigation */}
            <div className="mt-6 flex items-center justify-center gap-8 text-white md:hidden">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                className="flex h-[28px] w-[28px] items-center justify-center transition-opacity hover:opacity-70"
                aria-label="Previous slide"
              >
                <ArrowLeft className="h-full w-full" />
              </button>
              <div className="reviews-pagination flex items-center gap-2.5 !w-auto" />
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
      </div>
    </Section>
  )
}

