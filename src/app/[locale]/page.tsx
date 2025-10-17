import { HomePage } from '@/pagesComponent/home'
import { getValidLocale, type Locale } from '@/shared/config/i18n'
import { generateI18nMetadata } from '@/shared/lib/i18n/metadata'

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { locale: localeParam } = await params
  const locale = getValidLocale(localeParam)
  
  return await generateI18nMetadata({
    locale,
    page: 'home',
  })
}

export default async function Page({ params }: PageProps) {
  const { locale: localeParam } = await params
  const locale = getValidLocale(localeParam)
  
  return <HomePage locale={locale} />
}

