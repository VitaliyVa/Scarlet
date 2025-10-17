import { ServiceDetailPage } from '@/pagesComponent/service-detail'
import {
  ServicesHaircutAndStylingMetadata,
  ServicesHighlightsPackageMetadata,
} from '@/shared/config/seo'
import { ServiceSlugEnum } from '@/shared/config/site'
import { servicesData } from '@/pagesComponent/services/servicesData'
import { type Locale } from '@/shared/config/i18n'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

interface ServicePageProps {
  params: Promise<{
    locale: Locale
    serviceSlug: string
  }>
}

const serviceMetadata: Record<string, Metadata> = {
  [ServiceSlugEnum.HIGHLIGHTS_PACKAGE]: ServicesHighlightsPackageMetadata,
  [ServiceSlugEnum.HAIRCUT_AND_STYLING]: ServicesHaircutAndStylingMetadata,
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { serviceSlug } = await params
  const metadata = serviceMetadata[serviceSlug]
  if (!metadata) {
    return {}
  }
  return metadata
}

export async function generateStaticParams() {
  return Object.values(ServiceSlugEnum).map((slug) => ({
    serviceSlug: slug,
  }))
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { serviceSlug, locale } = await params
  const service = servicesData.find((s) => s.slug === serviceSlug)

  if (!service) {
    notFound()
  }

  return <ServiceDetailPage locale={locale} service={service} />
}

