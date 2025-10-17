import { ServicesPage } from '@/pagesComponent/services'
import { ServicesMetadata } from '@/shared/config/seo'
import { type Locale } from '@/shared/config/i18n'

export const metadata = ServicesMetadata

export default async function Services({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  return <ServicesPage locale={locale} />
}

