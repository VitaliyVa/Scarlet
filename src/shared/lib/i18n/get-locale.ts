'use client'

import { usePathname } from 'next/navigation'
import { i18nConfig, getValidLocale, type Locale } from '@/shared/config/i18n'

// Хук для отримання поточної локалі з URL на клієнті
export function useCurrentLocale(): Locale {
  const pathname = usePathname()
  
  // Отримуємо перший сегмент шляху (локаль)
  const segments = pathname.split('/')
  const localeSegment = segments[1]
  
  return getValidLocale(localeSegment)
}

