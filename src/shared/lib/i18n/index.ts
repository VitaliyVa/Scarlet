// Barrel export для i18n
// Розділені експорти щоб уникнути конфлікту імен useTranslation

// Клієнтські утиліти (використовуйте в 'use client' компонентах)
export { useTranslation } from './client'

// Серверні утиліти (використовуйте в серверних компонентах)
export { useTranslation as useServerTranslation, initI18next } from './server'

// Утиліта для отримання локалі на клієнті
export { useCurrentLocale } from './get-locale'

// Утиліта для метаданих
export { generateI18nMetadata } from './metadata'
