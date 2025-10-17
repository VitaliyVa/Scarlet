// Серверні утиліти для i18n
import { createInstance, type i18n as I18nInstance } from 'i18next'
import resourcesToBackend from 'i18next-resources-to-backend'
import { initReactI18next } from 'react-i18next/initReactI18next'
import { i18nConfig, type Locale } from '@/shared/config/i18n'

// Ініціалізація i18next для серверних компонентів
export async function initI18next(lng: Locale, ns: string | string[]) {
  const i18nInstance: I18nInstance = createInstance()
  await i18nInstance
    .use(initReactI18next)
    .use(
      resourcesToBackend(
        (language: string, namespace: string) =>
          import(`@/locales/${language}/${namespace}.json`)
      )
    )
    .init({
      supportedLngs: i18nConfig.locales,
      fallbackLng: i18nConfig.defaultLocale,
      lng,
      fallbackNS: 'common',
      defaultNS: 'common',
      ns,
      preload: typeof window === 'undefined' ? i18nConfig.locales : [],
    })

  return i18nInstance
}

// Хук для використання в серверних компонентах
export async function useTranslation(
  lng: Locale,
  ns: string | string[] = 'common',
  options: { keyPrefix?: string } = {}
) {
  const i18nextInstance = await initI18next(lng, ns)
  return {
    t: i18nextInstance.getFixedT(lng, Array.isArray(ns) ? ns[0] : ns, options.keyPrefix),
    i18n: i18nextInstance,
  }
}

