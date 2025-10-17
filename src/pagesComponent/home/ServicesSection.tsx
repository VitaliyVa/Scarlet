'use client'

import { Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import { ArrowLeft } from '@/shared/assets/icons/ArrowLeft'
import { ArrowRight } from '@/shared/assets/icons/ArrowRight'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { useRef } from 'react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import serviceAirtouch from '@/shared/assets/images/home/service-airtouch.png'
import serviceBalayage from '@/shared/assets/images/home/service-balayage.png'
import serviceColouring from '@/shared/assets/images/home/service-colouring.png'
import serviceWomenHaircut from '@/shared/assets/images/home/service-women-haircut.png'
import serviceMenHaircut from '@/shared/assets/images/home/service-men-haircut.png'
import serviceHairTreatments from '@/shared/assets/images/home/service-hair-treatments.png'

interface ServicesSectionProps {
  title: string
  viewAllButton: string
  services: {
    airtouch: string
    balayage: string
    colouring: string
    womenHaircut: string
    menHaircut: string
    hairTreatments: string
  }
}

const servicesData = [
  {
    id: 'airtouch',
    image: serviceAirtouch,
    nameKey: 'airtouch',
  },
  {
    id: 'balayage',
    image: serviceBalayage,
    nameKey: 'balayage',
  },
  {
    id: 'colouring',
    image: serviceColouring,
    nameKey: 'colouring',
  },
  {
    id: 'womenHaircut',
    image: serviceWomenHaircut,
    nameKey: 'womenHaircut',
  },
  {
    id: 'menHaircut',
    image: serviceMenHaircut,
    nameKey: 'menHaircut',
  },
  {
    id: 'hairTreatments',
    image: serviceHairTreatments,
    nameKey: 'hairTreatments',
  },
] as const

export function ServicesSection({ title, viewAllButton, services }: ServicesSectionProps) {
  const swiperRef = useRef<SwiperType | null>(null)

  return (
    <Section className="bg-white py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-10 md:gap-12">
          {/* Header with Title and Navigation */}
          <div className="flex items-center justify-between">
            <h2 className="font-radio-canada text-[32px] font-normal leading-normal text-dark md:text-[42px]">
              {title}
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

          {/* Services Slider */}
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={16}
              slidesPerView={1.5}
              pagination={{
                clickable: true,
                el: '.services-pagination',
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2.5,
                },
                768: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 3.5,
                },
                1280: {
                  slidesPerView: 4,
                },
              }}
              className="w-full"
            >
            {servicesData.map((service) => (
              <SwiperSlide key={service.id}>
                <div className="flex flex-col gap-2.5">
                  {/* Service Image */}
                  <div className="relative aspect-[288/340] w-full overflow-hidden rounded-lg">
                    <Image
                      src={service.image}
                      alt={services[service.nameKey]}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </div>

                  {/* Service Name */}
                  <h3 className="font-radio-canada text-[20px] font-medium leading-normal text-dark md:text-[24px]">
                    {services[service.nameKey]}
                  </h3>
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
            <div className="services-pagination flex items-center gap-2.5 !w-auto" />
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

          {/* View All Button */}
          <div className="flex justify-center max-900:hidden">
            <Button
              variant="secondary"
              className="w-fit border border-dark bg-white px-6 py-4 text-[16px] font-normal text-dark"
            >
              {viewAllButton}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}