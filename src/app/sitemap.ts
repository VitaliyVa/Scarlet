import { getSitemapPages, SERVICE_PAGES, siteConfig } from '@/shared/config/site'
import { i18nConfig } from '@/shared/config/i18n'
import type { MetadataRoute } from 'next'

const allowedFrequencies = [
  'always',
  'hourly',
  'daily',
  'weekly',
  'monthly',
  'yearly',
  'never',
] as const

type ChangeFrequency = (typeof allowedFrequencies)[number]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url
  const now = new Date().toISOString()
  const pages = getSitemapPages()

  // Генеруємо URL для всіх сторінок для всіх локалей
  const sitemapEntries: MetadataRoute.Sitemap = []

  i18nConfig.locales.forEach((locale) => {
    // Головна сторінка
    sitemapEntries.push({
      url: `${baseUrl}/${locale}`,
      lastModified: now,
      changeFrequency: 'daily' as ChangeFrequency,
      priority: 1,
      alternates: {
        languages: Object.fromEntries(
          i18nConfig.locales.map((loc) => [loc, `${baseUrl}/${loc}`])
        ),
      },
    })

    // Інші сторінки (якщо є)
    pages.forEach((page) => {
      // Пропускаємо головну, якщо вона вже додана
      if (page.url === '/' || page.url === '') return
      
      // Пропускаємо anchor links (URL з #)
      if (page.url.startsWith('#')) return

      sitemapEntries.push({
        url: `${baseUrl}/${locale}${page.url}`,
        lastModified: now,
        changeFrequency: 'monthly' as ChangeFrequency,
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(
            i18nConfig.locales.map((loc) => [
              loc,
              `${baseUrl}/${loc}${page.url}`,
            ])
          ),
        },
      })
    })

    // Service підсторінки
    Object.values(SERVICE_PAGES).forEach((servicePage) => {
      if (servicePage.showSiteMap) {
        sitemapEntries.push({
          url: `${baseUrl}/${locale}${servicePage.url}`,
          lastModified: now,
          changeFrequency: 'monthly' as ChangeFrequency,
          priority: 0.7,
          alternates: {
            languages: Object.fromEntries(
              i18nConfig.locales.map((loc) => [
                loc,
                `${baseUrl}/${loc}${servicePage.url}`,
              ])
            ),
          },
        })
      }
    })
  })

  return sitemapEntries
}
