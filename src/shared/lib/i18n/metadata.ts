// Утиліта для генерації мультимовних метаданих
import { Metadata } from 'next'
import { i18nConfig, type Locale } from '@/shared/config/i18n'
import { siteConfig } from '@/shared/config/site'

// Динамічний імпорт перекладів метаданих
async function getMetadataTranslations(locale: Locale) {
  try {
    const translations = await import(`@/locales/${locale}/metadata.json`)
    return translations.default
  } catch (error) {
    console.warn(`Failed to load metadata translations for ${locale}, falling back to en`)
    const fallback = await import('@/locales/en/metadata.json')
    return fallback.default
  }
}

export interface GenerateMetadataProps {
  locale: Locale
  page?: 'home' | 'about' | 'contact'
  customTitle?: string
  customDescription?: string
  image?: string
  noIndex?: boolean
}

export async function generateI18nMetadata(props: GenerateMetadataProps): Promise<Metadata> {
  const { locale, page, customTitle, customDescription, image, noIndex = false } = props
  
  const translations = await getMetadataTranslations(locale)
  
  // Визначаємо title та description
  const title = customTitle || (page ? translations.pages[page]?.title : translations.site.title)
  const description = customDescription || (page ? translations.pages[page]?.description : translations.site.description)
  
  // Базовий URL з локаллю
  const baseUrl = siteConfig.url
  const currentUrl = `${baseUrl}/${locale}`
  
  // Генеруємо alternate URLs для всіх локалей
  const languages: Record<string, string> = {}
  i18nConfig.locales.forEach((loc) => {
    languages[loc] = `${baseUrl}/${loc}`
  })
  
  return {
    title,
    description,
    keywords: translations.site.keywords,
    openGraph: {
      type: 'website',
      locale: locale === 'en' ? 'en_US' : 'uk_UA',
      url: currentUrl,
      title,
      description,
      siteName: translations.site.title,
      images: [
        {
          url: image || siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image || siteConfig.ogImage],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: currentUrl,
      languages,
    },
  }
}

