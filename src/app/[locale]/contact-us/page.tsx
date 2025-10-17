import { ContactUsPage } from '@/pagesComponent/contact-us'
import { ContactUsMetadata } from '@/shared/config/seo'
import { type Locale } from '@/shared/config/i18n'

export const metadata = ContactUsMetadata

interface ContactUsProps {
  params: Promise<{
    locale: Locale
  }>
}

export default async function ContactUs({ params }: ContactUsProps) {
  const { locale } = await params
  return <ContactUsPage locale={locale} />
}

