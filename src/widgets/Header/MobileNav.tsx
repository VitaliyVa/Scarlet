'use client'

import { getNavigationPages, getLocalizedUrl, siteConfig } from '@/shared/config/site'
import { NavLink } from '@/shared/ui/base'
import { InstaIcon } from '@/shared/assets/icons/InstaIcon'
import { FacebookIcon } from '@/shared/assets/icons/FacebookIcon'
import { CloseIcon } from '@/shared/assets/icons/CloseIcon'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { HeaderActions } from './HeaderActions'
import { useTranslation } from '@/shared/lib/i18n/client'
import type { Locale } from '@/shared/config/i18n'

import type { HeaderScheme } from '.'
import { MenuIcon } from '@/shared/assets/icons/MenuIcon'

interface MobileNavProps {
  scheme?: HeaderScheme
  logo?: string
  locale: Locale
  onMobileMenuToggle?: (isOpen: boolean) => void
}

export function MobileNav({ scheme = 'dark', logo = '/logoWhite.svg', locale, onMobileMenuToggle }: MobileNavProps) {
  const { t: tNav } = useTranslation(locale, 'navigation')
  const { t: tHeader } = useTranslation(locale, 'header')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuAnimating, setMenuAnimating] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const cls = 'menu-open'
    if (mobileOpen) {
      document.documentElement.classList.add(cls)
      document.body.classList.add(cls)
      // Запускаємо анімацію пунктів меню з невеликою затримкою
      setTimeout(() => setMenuAnimating(true), 100)
    } else {
      document.documentElement.classList.remove(cls)
      document.body.classList.remove(cls)
      setMenuAnimating(false)
    }
    
    // Повідомляємо батьківський компонент про зміну стану меню
    onMobileMenuToggle?.(mobileOpen)
  }, [mobileOpen, onMobileMenuToggle])

  const schemeClass = scheme === 'light' ? 'header-scheme-light' : 'header-scheme-dark'
  const iconColor = 'text-[var(--header-fg)]'

  return (
    <div className="max-1024:flex hidden items-center justify-between w-full">
      
      <div className="w-10" />
      
      <HeaderActions className="relative right-[18px] border-l-0 pl-0 ml-0" locale={locale} />
      
      <button
        type="button"
        className={`p-2 rounded hamburger-button ${mobileOpen ? 'open' : ''}`}
        aria-label={mobileOpen ? tHeader('ariaLabels.closeMenu') : tHeader('ariaLabels.openMenu')}
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        onClick={() => setMobileOpen((v) => !v)}
        suppressHydrationWarning
      >
        <div className="relative w-6 h-6">
          <MenuIcon className={`${iconColor} w-6 h-6 absolute inset-0 hamburger-icon ${mobileOpen ? 'open' : ''}`} />
          <CloseIcon className={`${iconColor} w-6 h-6 absolute inset-0 close-icon ${mobileOpen ? 'open' : ''}`} />
        </div>
      </button>
      {mobileOpen && (
        <nav
          id="mobile-menu"
          className={`fixed top-[72px] left-0 w-full inset-0 h-[calc(100vh-72px)] z-50 header-panel ${schemeClass} mobile-menu-panel open`}
          aria-label="Mobile menu"
        >
        
          <ul className="flex flex-col gap-2 px-[46px] py-3">
            {getNavigationPages().map((page) => {
              const localizedUrl = getLocalizedUrl(page.url, locale)
              const isActive = pathname.startsWith(localizedUrl) && page.url !== '/'
              return (
                <li key={page.url} className={`mobile-menu-item ${menuAnimating ? 'animate' : ''}`}>
                  <NavLink
                    href={localizedUrl}
                    className={`block py-3 text-lg text-center font-normal font-radio-canada leading-normal border-b border-white/30 tracking-[0.34px] hover:[background-image:var(--gold)] hover:[-webkit-background-clip:text] hover:[background-clip:text] hover:[color:transparent] ${
                      isActive ? '[background-image:var(--gold)] [-webkit-background-clip:text] [background-clip:text] [color:transparent]' : ''
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span suppressHydrationWarning>{tNav(page.labelKey.replace('navigation:', ''))}</span>
                  </NavLink>
                </li>
              )
            })}
          </ul>
          <div className={`mt-auto flex px-4 pt-2 justify-center items-center mobile-menu-social ${menuAnimating ? 'animate' : ''}`}>
            <div className="flex items-center gap-4">
              <a href={siteConfig?.social?.instagram ?? '#'} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <InstaIcon className={`${iconColor} w-6 h-6`} />
              </a>
              <a href={siteConfig?.social?.facebook ?? '#'} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <FacebookIcon className={`${iconColor} w-6 h-6`} />
              </a>
            </div>
          </div>
        </nav>
      )}
    </div>
  )
}
