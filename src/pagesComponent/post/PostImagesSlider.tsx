'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { ArrowLeft } from '@/shared/assets/icons/ArrowLeft'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
import { type StaticImageData } from 'next/image'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface PostImagesSliderProps {
  images: StaticImageData[]
  alt: string
  uniqueKey?: string
}

export function PostImagesSlider({ images, alt, uniqueKey }: PostImagesSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null)
  
  // Generate unique key if not provided
  const paginationKey = uniqueKey || `post-images-${Math.random().toString(36).substr(2, 9)}`
  const paginationSelector = `.post-images-pagination-${paginationKey}`

  // If only one image, show it without slider
  if (images.length === 1) {
    return (
      <div className="h-[500px] w-full overflow-hidden">
        <Image
          src={images[0]}
          alt={alt}
          className="h-full w-full object-cover"
          width={388}
          height={500}
          priority
        />
      </div>
    )
  }

  // Multiple images - show slider
  return (
    <div className="flex w-full flex-col gap-3.5">
      <div className="h-[500px] w-full overflow-hidden">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          pagination={{
            clickable: true,
            el: paginationSelector,
            bulletClass: 'swiper-pagination-bullet',
            bulletActiveClass: 'swiper-pagination-bullet-active',
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          className="h-full w-full"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <Image
                src={image}
                alt={`${alt} - ${index + 1}`}
                className="h-full w-full object-cover"
                width={388}
                height={500}
                priority={index === 0}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Navigation & Pagination */}
      <div className="flex items-center justify-center gap-8">
        {/* Previous Button */}
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          className="flex h-7 w-7 rotate-180 scale-y-[-100%] items-center justify-center text-dark transition-opacity hover:opacity-70"
          aria-label="Previous image"
        >
          <ArrowRight className="h-full w-full" />
        </button>

        {/* Pagination Bullets */}
        <div className={`post-images-pagination-${paginationKey} flex items-center gap-2.5 !w-auto`} />

        {/* Next Button */}
        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          className="flex h-7 w-7 items-center justify-center text-dark transition-opacity hover:opacity-70"
          aria-label="Next image"
        >
          <ArrowRight className="h-full w-full" />
        </button>
      </div>
    </div>
  )
}

