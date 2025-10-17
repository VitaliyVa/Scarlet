'use client'

import { Section } from '@/shared/ui/base'
import { ArrowLeft } from '@/shared/assets/icons/ArrowLeft'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { type Service } from '@/shared/types/services'
import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'
import { getLocalizedUrl } from '@/shared/config/site'

interface ServiceDetailHeroProps {
  locale: Locale
  service: Service
  categoryName: string
  serviceName: string
  serviceDescription: string
}

export function ServiceDetailHero({
  locale,
  service,
  categoryName,
  serviceName,
  serviceDescription,
}: ServiceDetailHeroProps) {
  const router = useRouter()
  const { t } = useTranslation(locale, 'services')

  const handleBack = () => {
    router.back()
  }

  return (
    <Section className="bg-white py-[30px] md:py-[40px] lg:py-[60px]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col-reverse gap-[60px] md: md:items-center lg:flex-row">
          {/* Image */}
          <div className="relative h-[300px] w-full shrink-0 overflow-hidden rounded-lg md:h-[436px] md:w-[420px]">
            <Image
              src={service.image}
              alt={serviceName}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 420px"
            />
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col gap-[18px]">
            {/* Breadcrumbs */}
            <div className="hidden items-center gap-5 lg:flex">
              <Link
                href={getLocalizedUrl('/services', locale)}
                className="font-radio-canada text-[16px] font-normal leading-normal text-dark transition-colors duration-300 hover:text-goldBase"
              >
                {categoryName}
              </Link>
              <svg
                width="8"
                height="4"
                viewBox="0 0 8 4"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="rotate-[-90deg] text-dark"
              >
                <path
                  d="M1 0.5L4 3.5L7 0.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-radio-canada text-[16px] font-normal leading-normal text-dark">
                {serviceName}
              </span>
            </div>

            {/* Back Button & Title */}
            <div className="flex items-center gap-[18px]">
              <button
                type="button"
                onClick={handleBack}
                className="flex h-[42px] w-[42px] shrink-0 items-center justify-center text-dark transition-opacity hover:opacity-70"
                aria-label="Go back"
              >
                <ArrowLeft className="h-full w-full" />
              </button>
              <h1 className="font-radio-canada text-[42px] font-normal capitalize leading-normal text-dark md:text-[60px]">
                {serviceName}
              </h1>
            </div>

            {/* Description */}
            <p className="font-geologica text-[16px] font-light leading-normal text-dark">
              {serviceDescription}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

