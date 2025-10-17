'use client'

import { getNavigationPages, getLocalizedUrl } from '@/shared/config/site'
import { Button, NavLink } from '@/shared/ui/base'
import { usePathname } from 'next/navigation'
import { HeaderActions } from './HeaderActions'
import { useTranslation } from '@/shared/lib/i18n/client'
import type { Locale } from '@/shared/config/i18n'

import type { HeaderScheme } from '.'

interface DesktopNavProps {
  scheme?: HeaderScheme
  locale: Locale
}

export function DesktopNav({ scheme = 'dark', locale }: DesktopNavProps) {
  const { t } = useTranslation(locale, 'navigation')
  const pages = getNavigationPages().filter(page => page.url !== '/') // Виключаємо Home для десктопу
  const pathname = usePathname()
  const linkBase = 'text-lg font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm'

  return (
    <>
      <div className="flex items-center gap-8 max-1024:hidden">
        {pages.map((page) => {
          const localizedUrl = getLocalizedUrl(page.url, locale)
          const isActive = pathname.startsWith(localizedUrl) && page.url !== '/'
          return (
            <Button key={page.url} variant="text" className="px-0 py-0">
              <NavLink
                key={page.url}
                href={localizedUrl}
                className={`${linkBase} ${
                  isActive 
                    ? '[background-image:var(--gold)] [-webkit-background-clip:text] [background-clip:text] [color:transparent]' 
                    : 'text-[var(--header-fg)] hover:[background-image:var(--gold)] hover:[-webkit-background-clip:text] hover:[background-clip:text] hover:[color:transparent]'
                }`}
              >
                <span suppressHydrationWarning>{t(page.labelKey.replace('navigation:', ''))}</span>
              </NavLink>
            </Button>
          )
        })}
      </div>

      <HeaderActions className="max-1024:hidden" locale={locale} />
    </>
  )
}
