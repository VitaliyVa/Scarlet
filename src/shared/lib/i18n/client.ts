'use client'

// Клієнтські утиліти для i18n
import i18next, { type i18n as I18nInstance } from 'i18next'
import resourcesToBackend from 'i18next-resources-to-backend'
import { useEffect, useState } from 'react'
import {
  initReactI18next,
  useTranslation as useTranslationOrg,
} from 'react-i18next'
import { i18nConfig, type Locale } from '@/shared/config/i18n'

const runsOnServerSide = typeof window === 'undefined'

// Ініціалізація i18next для клієнтських компонентів
i18next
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
    lng: undefined, // Буде встановлено динамічно
    fallbackNS: 'common',
    defaultNS: 'common',
    ns: ['common'],
    preload: runsOnServerSide ? i18nConfig.locales : [],
  })

export function useTranslation(
  lng: Locale,
  ns: string | string[] = 'common',
  options: { keyPrefix?: string } = {}
) {
  const ret = useTranslationOrg(ns, options)
  const { i18n } = ret

  if (runsOnServerSide && lng && i18n.resolvedLanguage !== lng) {
    i18n.changeLanguage(lng)
  } else {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [activeLng, setActiveLng] = useState(i18n.resolvedLanguage)

    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      if (activeLng === i18n.resolvedLanguage) return
      setActiveLng(i18n.resolvedLanguage)
    }, [activeLng, i18n.resolvedLanguage])

    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      if (!lng || i18n.resolvedLanguage === lng) return
      i18n.changeLanguage(lng)
    }, [lng, i18n])
  }

  return ret
}

