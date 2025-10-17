import { type Locale } from '@/shared/config/i18n'
import { SalonPolicyPage } from '@/pagesComponent/salon-policy'
import { SalonPolicyMetadata } from '@/shared/config/seo'

export const metadata = SalonPolicyMetadata

interface PageProps {
  params: Promise<{
    locale: Locale
  }>
}

export default async function SalonPolicy({ params }: PageProps) {
  const { locale } = await params

  return <SalonPolicyPage locale={locale} />
}
