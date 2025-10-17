'use client'

import { Section } from '@/shared/ui/base'
import { Button } from '@/shared/ui/base'
import Image from 'next/image'
import Link from 'next/link'
import { ServiceCategory, type Service } from '@/shared/types/services'
import { servicesData } from './servicesData'
import { useState } from 'react'
import { cn } from '@/shared/lib/utils'
import { type Locale } from '@/shared/config/i18n'
import { getLocalizedUrl } from '@/shared/config/site'

interface ServicesListSectionProps {
  locale: Locale
  categories: {
    coloring: string
    haircut: string
    beauty: string
    styling: string
  }
  services: {
    solidColor: string
    solidColorDesc: string
    highlights: string
    highlightsDesc: string
    airtouch: string
    airtouchDesc: string
    balayage: string
    balayageDesc: string
    toner: string
    tonerDesc: string
    learnMore: string
  }
}

interface ServiceCardProps {
  locale: Locale
  service: Service
  serviceName: string
  serviceDescription: string
  learnMoreText: string
}

function ServiceCard({
  locale,
  service,
  serviceName,
  serviceDescription,
  learnMoreText,
}: ServiceCardProps) {
  return (
    <div className="flex w-full flex-row gap-3 border-t border-dark/40 px-0 py-[20px] md:flex-row md:gap-5 lg:flex-row lg:items-center lg:gap-[60px]">
      {/* Service Image */}
      <div className="relative h-[150px] w-[150px] shrink-0 overflow-hidden rounded-lg bg-white md:h-[160px] md:w-[160px]">
        <Image
          src={service.image}
          alt={serviceName}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 150px, 160px"
        />
      </div>

      {/* Service Info */}
      <div className="flex flex-1 flex-col gap-3 md:gap-5">
        <h3 className="font-radio-canada text-[20px] font-medium leading-normal text-dark md:text-[24px] lg:text-[28px]">
          {serviceName}
        </h3>
        <p className="font-inter text-[14px] font-normal leading-normal text-dark line-clamp-2 md:text-[16px] md:line-clamp-none">
          {serviceDescription}
        </p>
        {/* Learn More Button */}
        <Link
          href={getLocalizedUrl(`/services/${service.slug}`, locale)}
          className="w-full lg:w-[240px]"
        >
          <Button
            variant="secondary"
            className="w-full shrink-0 border border-dark bg-white px-4 py-3 text-[14px] font-normal text-dark md:px-6 md:py-4 md:text-[16px]"
          >
            {learnMoreText}
          </Button>
        </Link>
      </div>
    </div>
  )
}

export function ServicesListSection({ locale, categories, services }: ServicesListSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>(ServiceCategory.COLORING)

  const categoryItems = [
    { key: ServiceCategory.COLORING, label: categories.coloring },
    { key: ServiceCategory.HAIRCUT, label: categories.haircut },
    { key: ServiceCategory.BEAUTY, label: categories.beauty },
    { key: ServiceCategory.STYLING, label: categories.styling },
  ]

  // Filter services by active category
  const filteredServices = servicesData.filter((service) => service.category === activeCategory)

  return (
    <Section className="bg-white py-[30px] md:py-20">
      <div className="container mx-auto  px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-10">
          {/* Category Filters */}
          <div className="relative flex flex-wrap items-center justify-center gap-8 md:gap-20">
            {categoryItems.map((category) => (
              <button
                key={category.key}
                type="button"
                onClick={() => setActiveCategory(category.key)}
                className={cn(
                  'flex flex-col gap-1.5 transition-colors duration-300',
                  activeCategory === category.key
                    ? 'text-goldBase'
                    : 'text-dark hover:text-goldBase/70',
                )}
              >
                <p className="font-radio-canada text-[14px] font-medium leading-normal md:text-[16px]">
                  {category.label}
                </p>
                  <div className={cn("h-0.5 w-full", activeCategory === category.key ? "bg-goldBase" : "bg-transparent")} />
              </button>
            ))}
          </div>

          {/* Services List */}
          <div className="flex flex-col">
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  locale={locale}
                  service={service}
                  serviceName={services[service.nameKey as keyof typeof services]}
                  serviceDescription={services[service.descriptionKey as keyof typeof services]}
                  learnMoreText={services.learnMore}
                />
              ))
            ) : (
              <div className="py-20 text-center">
                <p className="font-inter text-[18px] text-dark/60">
                  No services available in this category yet.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  )
}

