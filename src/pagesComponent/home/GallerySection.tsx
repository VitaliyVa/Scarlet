'use client'

import { Section } from '@/shared/ui/base'
import { ArrowLeft } from '@/shared/assets/icons/ArrowLeft'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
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

import gallery1 from '@/shared/assets/images/home/gallery-1.png'
import gallery2 from '@/shared/assets/images/home/gallery-2.png'
import gallery3 from '@/shared/assets/images/home/gallery-3.png'
import gallery4 from '@/shared/assets/images/home/gallery-4.png'
import gallery5 from '@/shared/assets/images/home/gallery-5.png'
import gallery6 from '@/shared/assets/images/home/gallery-6.png'
import gallery7 from '@/shared/assets/images/home/gallery-7.png'

interface GallerySectionProps {
  locale: Locale
}

// Gallery images data з різними пропорціями як в дизайні
const galleryImages = [
  { id: 1, image: gallery1, alt: 'Salon interior', width: 449, height: 300 },
  { id: 2, image: gallery2, alt: 'Client styling', width: 226, height: 300 },
  { id: 3, image: gallery3, alt: 'Hair treatment', width: 200, height: 300 },
  { id: 4, image: gallery4, alt: 'Salon workspace', width: 540, height: 300 },
  { id: 5, image: gallery5, alt: 'Hair care', width: 450, height: 300 },
  { id: 6, image: gallery6, alt: 'Hair products', width: 200, height: 300 },
  { id: 7, image: gallery7, alt: 'Styling process', width: 533, height: 300 },
]

export function GallerySection({ locale }: GallerySectionProps) {
  const swiperRef = useRef<SwiperType | null>(null)
  const { t } = useTranslation(locale, 'home')

  return (
    <Section className="bg-white py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-10 md:gap-12">
          {/* Header with Title and Navigation */}
          <div className="flex items-center justify-between">
            <h2 className="font-radio-canada text-[32px] font-normal leading-normal text-dark md:text-[42px]">
              {t('gallery.title')}
            </h2>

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

          {/* Gallery Slider */}
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={10}
              slidesPerView="auto"
              pagination={{
                clickable: true,
                el: '.gallery-pagination',
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper
              }}
              className="w-full"
            >
            {galleryImages.map((item) => (
              <SwiperSlide key={item.id} style={{ width: 'auto' }}>
                <div
                  className="relative h-[300px] overflow-hidden rounded-lg"
                  style={{
                    width: `${item.width}px`,
                    maxWidth: '100%',
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    sizes={`${item.width}px`}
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
            <div className="gallery-pagination flex items-center gap-2.5 !w-auto" />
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

