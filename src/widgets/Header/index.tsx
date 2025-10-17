'use client'

import { cn } from '@/shared/lib/utils'
import { ImageComponent } from '@/shared/ui/base'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'
import { useTranslation } from '@/shared/lib/i18n/client'
import { useStore } from '@/store'

import type { Locale } from '@/shared/config/i18n'

export type HeaderScheme = 'dark' | 'light'

// Сторінки з темною схемою хедера
const DARK_SCHEME_PAGES = ['/', '/team', '/products', '/blog', '/contact-us']

export interface HeaderProps {
  desktopScheme?: HeaderScheme
  mobileScheme?: HeaderScheme
  locale: Locale
}

export function Header({ desktopScheme, mobileScheme, locale }: HeaderProps) {
  const { t } = useTranslation(locale, 'header')
  const pathname = usePathname()
  
  // Автоматично визначаємо схему на основі поточної сторінки
  const getSchemeFromPath = (path: string): HeaderScheme => {
    // Видаляємо локалізацію з шляху для порівняння
    const pathWithoutLocale = path.replace(/^\/[a-z]{2}/, '') || '/'
    const shouldUseDarkScheme = DARK_SCHEME_PAGES.includes(pathWithoutLocale)
    return shouldUseDarkScheme ? 'dark' : 'light'
  }
  
  const [currentScheme, setCurrentScheme] = useState<HeaderScheme>(() => getSchemeFromPath(pathname))
  useEffect(() => {
    const newScheme = getSchemeFromPath(pathname)
    setCurrentScheme(newScheme)
  }, [pathname])
  
  // Використовуємо передану схему або автоматично визначену
  const finalDesktopScheme = desktopScheme ?? currentScheme
  const finalMobileScheme = mobileScheme ?? currentScheme
  
  const isLightDesktop = finalDesktopScheme === 'light'
  const isLightMobile = finalMobileScheme === 'light'
  const logoDesktop = isLightDesktop ? '/logoBlack.svg' : '/logoWhite.svg'
  const logoMobile = isLightMobile ? '/logoBlack.svg' : '/logoWhite.svg'

  const [isFixed, setIsFixed] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Отримуємо висоту хедера
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight)
    }

    const handleScroll = () => {
      const viewportHeight = window.innerHeight
      const scrollY = window.scrollY

      // Коли проскролили більше ніж 100vh
      if (scrollY > viewportHeight) {
        setIsFixed(true)
      } else {
        setIsFixed(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Placeholder для уникнення ривка */}
      {isFixed && <div style={{ height: `${headerHeight}px` }} aria-hidden />}
      
      {/* Додатковий spacer для light схеми */}
      {isLightDesktop && !isFixed && <div style={{ height: '72px' }} aria-hidden />}

      <header
        ref={headerRef}
        className={cn(
          'top-0 left-0 right-0 z-40 border-b',
          'header-panel transition-all duration-300 ease-in-out',
          // Використовуємо мобільну схему коли меню відкрите, інакше десктопну
          isMobileMenuOpen 
            ? (isLightMobile ? 'header-scheme-light' : 'header-scheme-dark')
            : (isLightDesktop ? 'header-scheme-light' : 'header-scheme-dark'),
          isFixed ? 'fixed animate-slideDown' : 'absolute',
          // Прозорий фон для темного хедера коли не fixed і меню закрите
          !isFixed && !isLightDesktop && !isMobileMenuOpen && '!bg-transparent border-transparent'
        )}
      >
        <div className="container mx-auto px-4 !py-4 flex items-center justify-between">
          <Link
            href="/"
            className="font-bold w-[50px] text-xl hover:text-accent transition-colors"
            aria-label={t('ariaLabels.goToHome')}
            suppressHydrationWarning
          >
            <ImageComponent
              src={logoDesktop}
              alt="Logo"
              className="w-full h-auto"
              width={120}
              height={40}
            />
          </Link>
          <DesktopNav scheme={finalDesktopScheme} locale={locale} />
          <MobileNav 
            scheme={finalMobileScheme} 
            logo={logoMobile} 
            locale={locale} 
            onMobileMenuToggle={setIsMobileMenuOpen}
          />
        </div>
      </header>
    </>
  )
}
