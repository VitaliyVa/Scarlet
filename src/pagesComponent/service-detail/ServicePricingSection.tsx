'use client'

import { Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import { PriceIcon } from '@/shared/assets/icons/PriceIcon'
import { HoursIcon } from '@/shared/assets/icons/HoursIcon'
import { type ServicePricing } from '@/shared/types/pricing'
import { BookingModal } from './BookingModal'
import { useState } from 'react'
import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'
import Image, { type StaticImageData } from 'next/image'

interface ServicePricingSectionProps {
  locale: Locale
  serviceName: string
  serviceDescription: string
  pricing: ServicePricing
  serviceImage: string | StaticImageData
}

export function ServicePricingSection({
  locale,
  serviceName,
  serviceDescription,
  pricing,
  serviceImage,
}: ServicePricingSectionProps) {
  const { t } = useTranslation(locale, 'services')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0 && mins > 0) {
      return `${hours}hr ${mins}min`
    }
    if (hours > 0) {
      return `${hours}hr`
    }
    return `${mins}min`
  }

  return (
    <>
      <Section className="bg-white py-[30px] md:py-[40px] lg:py-[60px]">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
           {/* Extra Small Mobile Layout (<375px) */}
           <div className="flex-col gap-3 border-t border-dark/40 px-[10px] py-[16px] hidden max-375:flex">
             {/* Image */}
             <div className="relative h-[150px] w-[150px] mx-auto">
               <Image
                 src={serviceImage}
                 alt={serviceName}
                 fill
                 className="object-cover rounded-lg"
                 sizes="150px"
               />
             </div>

             {/* Title */}
             <h2 className="font-radio-canada text-[20px] font-medium leading-normal text-dark text-center">
               Full Highlights Fine & SHORT Length (Roots to Chin Level)
             </h2>

             {/* Description */}
             <p className="font-inter text-[16px] font-normal leading-normal text-dark text-center">
               $140 Toner - $50 Olaplex Treatment - $50
             </p>

             {/* Price & Duration */}
             <div className="flex flex-col gap-[10px] mx-auto">
               <div className="flex items-center gap-[10px]">
                 <PriceIcon className="h-[22px] w-[22px] text-dark" />
                 <span className="font-inter text-[18px] font-normal leading-normal text-dark">
                   240$
                 </span>
               </div>
               <div className="flex items-center gap-[10px]">
                 <HoursIcon className="h-[22px] w-[22px] text-dark" />
                 <span className="font-inter text-[18px] font-normal leading-normal text-dark">
                   1hr 30min
                 </span>
               </div>
             </div>
             
             {/* Book Now Button */}
             <Button
               variant="secondary"
               onClick={() => setIsModalOpen(true)}
               className="border border-dark bg-white px-6 py-4 text-[16px] font-normal text-dark w-full"
             >
               Book Now
             </Button>
           </div>

           {/* Regular Mobile Layout (375px-639px) */}
           <div className="flex max-375:hidden md:hidden flex-col gap-3 border-t border-dark/40 px-[10px] py-[16px]">
             {/* First row: Image + Content */}
             <div className="flex gap-[10px] items-center">
               {/* Service Image */}
               <div className="relative h-[150px] w-[150px] shrink-0 overflow-hidden rounded-lg bg-white">
                 <Image
                   src={serviceImage}
                   alt={serviceName}
                   fill
                   className="object-cover"
                   sizes="150px"
                 />
               </div>

               {/* Service Info */}
               <div className="flex flex-1 flex-col gap-3">
                 <h2 className="font-radio-canada text-[20px] font-medium leading-normal text-dark">
                   Full Highlights Fine & SHORT Length (Roots to Chin Level)
                 </h2>
                 <p className="font-inter text-[16px] font-normal leading-normal text-dark">
                   $140 Toner - $50 Olaplex Treatment - $50
                 </p>
               </div>
             </div>

             {/* Second row: Price/Duration + Button */}
             <div className="flex items-center justify-between">
               {/* Price & Duration */}
               <div className="flex flex-col gap-[10px] w-[118px]">
                 <div className="flex items-center gap-[10px]">
                   <PriceIcon className="h-[22px] w-[22px] text-dark" />
                   <span className="font-inter text-[18px] font-normal leading-normal text-dark">
                     240$
                   </span>
                 </div>
                 <div className="flex items-center gap-[10px]">
                   <HoursIcon className="h-[22px] w-[22px] text-dark" />
                   <span className="font-inter text-[18px] font-normal leading-normal text-dark">
                     1hr 30min
                   </span>
                 </div>
               </div>
               
               {/* Book Now Button */}
               <Button
                 variant="secondary"
                 onClick={() => setIsModalOpen(true)}
                 className="border border-dark bg-white px-6 py-4 text-[16px] font-normal text-dark w-[200px]"
               >
                 Book Now
               </Button>
             </div>
           </div>

          {/* Desktop/Tablet Layout */}
          <div className="hidden md:flex flex-col gap-3 border-t border-dark/40 px-0 py-[20px] lg:flex-row lg:items-center lg:gap-[52px]">
            {/* Service Image */}
            <div className="relative h-[160px] w-[160px] shrink-0 overflow-hidden rounded-lg bg-white">
              <Image
                src={serviceImage}
                alt={serviceName}
                fill
                className="object-cover"
                sizes="160px"
              />
            </div>

            {/* Service Info */}
            <div className="flex flex-1 flex-col gap-5">
              <h2 className="font-radio-canada text-[24px] font-medium leading-normal text-dark lg:text-[28px]">
                Full Highlights Fine & SHORT Length (Roots to Chin Level)
              </h2>
              <p className="font-inter text-[16px] font-normal leading-normal text-dark">
                $140 Toner - $50 Olaplex Treatment - $50
              </p>
            </div>

            {/* Price, Duration & Button */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center lg:gap-[17px]">
              {/* Price & Duration */}
              <div className="flex flex-col gap-[10px] w-[118px]">
                <div className="flex items-center gap-[10px]">
                  <PriceIcon className="h-[22px] w-[22px] text-dark" />
                  <span className="font-inter text-[18px] font-normal leading-normal text-dark">
                    240$
                  </span>
                </div>
                <div className="flex items-center gap-[10px]">
                  <HoursIcon className="h-[22px] w-[22px] text-dark" />
                  <span className="font-inter text-[18px] font-normal leading-normal text-dark">
                    1hr 30min
                  </span>
                </div>
              </div>
              
              {/* Book Now Button */}
              <Button
                variant="secondary"
                onClick={() => setIsModalOpen(true)}
                className="w-full border border-dark bg-white px-6 py-4 text-[16px] font-normal text-dark lg:w-[200px]"
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Booking Modal */}
      <BookingModal
        locale={locale}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        serviceName={serviceName}
        serviceDescription={serviceDescription}
        pricing={pricing}
      />
    </>
  )
}

