'use client'

import { Section } from '@/shared/ui/base'
import { ArrowLeft } from '@/shared/assets/icons/ArrowLeft'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
import { InstaIcon } from '@/shared/assets/icons/InstaIcon'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { useRef } from 'react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import instagram1 from '@/shared/assets/images/home/instagram-1.png'

interface InstagramSectionProps {
  title: string
}

// Mock data - в реальному проекті можна підключити Instagram API
const instagramPosts = [
  { id: 1, image: instagram1, alt: 'Hair styling by Scarlett O\'Hair' },
  { id: 2, image: instagram1, alt: 'Beautiful hair color' },
  { id: 3, image: instagram1, alt: 'Professional haircut' },
  { id: 4, image: instagram1, alt: 'Hair transformation' },
  { id: 5, image: instagram1, alt: 'Salon atmosphere' },
  { id: 6, image: instagram1, alt: 'Client results' },
]

export function InstagramSection({ title }: InstagramSectionProps) {
  const swiperRef = useRef<SwiperType | null>(null)

  return (
    <Section className="bg-white py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-10 md:gap-12">
          {/* Header with Title and Navigation */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <h2 className="font-radio-canada text-[32px] font-normal leading-normal text-dark md:text-[42px]">
                {title}
              </h2>
              <InstaIcon className="h-[32px] w-[32px] text-dark md:h-[40px] md:w-[40px]" />
            </div>

            {/* Custom Navigation Buttons - Desktop only */}
            <div className="hidden items-center gap-8 md:flex">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                className="flex h-[42px] w-[42px] items-center justify-center text-dark transition-opacity hover:opacity-70"
                aria-label="Previous slide"
              >
                <ArrowLeft className="h-full w-full" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                className="flex h-[42px] w-[42px] items-center justify-center text-dark transition-opacity hover:opacity-70"
                aria-label="Next slide"
              >
                <ArrowRight className="h-full w-full" />
              </button>
            </div>
          </div>

          {/* Instagram Gallery Slider */}
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={10}
              slidesPerView={2.5}
              pagination={{
                clickable: true,
                el: '.instagram-pagination',
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2.5,
                  spaceBetween: 10,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 10,
                },
                1024: {
                  slidesPerView: 4,
                  spaceBetween: 10,
                },
              }}
              className="w-full"
            >
            {instagramPosts.map((post) => (
              <SwiperSlide key={post.id}>
                <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Mobile Pagination & Navigation */}
          <div className="mt-6 flex items-center justify-center gap-8 text-dark md:hidden">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              className="flex h-[28px] w-[28px] items-center justify-center transition-opacity hover:opacity-70"
              aria-label="Previous slide"
            >
              <ArrowLeft className="h-full w-full" />
            </button>
            <div className="instagram-pagination flex items-center gap-2.5 !w-auto" />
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
    </Section>
  )
}

