// Конфігурація i18n
export const i18nConfig = {
  defaultLocale: 'en',
  locales: ['en', 'uk'],
  localeLabels: {
    en: 'EN',
    uk: 'UA',
  },
} as const

export type Locale = (typeof i18nConfig.locales)[number]

// Функція для перевірки чи локаль валідна
export function isValidLocale(locale: string): locale is Locale {
  return i18nConfig.locales.includes(locale as Locale)
}

// Функція для отримання локалі з можливим fallback
export function getValidLocale(locale: string | undefined): Locale {
  if (locale && isValidLocale(locale)) {
    return locale
  }
  return i18nConfig.defaultLocale
}

