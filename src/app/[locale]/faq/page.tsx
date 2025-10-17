import { FAQPage } from '@/pagesComponent/faq'
import { FaqMetadata } from '@/shared/config/seo'
import { type Locale } from '@/shared/config/i18n'

export const metadata = FaqMetadata

interface FaqProps {
  params: Promise<{
    locale: Locale
  }>
}

export default async function Faq({ params }: FaqProps) {
  const { locale } = await params
  return <FAQPage locale={locale} />
}

