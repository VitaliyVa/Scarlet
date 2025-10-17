'use client'

import { PAGES, PageKeyEnum, getLocalizedUrl } from '@/shared/config/site'
import Link from 'next/link'
import { useTranslation } from '@/shared/lib/i18n/client'
import type { Locale } from '@/shared/config/i18n'
import Image from 'next/image'
import logoWhite from '@/../public/logoWhite.svg'
import { StarwayIcon } from '@/shared/assets/icons/StarwayIcon'
import { PhoneNumber } from '@/shared/assets/icons/PhoneNumber'
import { MailIcon } from '@/shared/assets/icons/MailIcon'
import { LocationIcon } from '@/shared/assets/icons/LocationIcon'
import { InstaIcon } from '@/shared/assets/icons/InstaIcon'
import { FacebookIcon } from '@/shared/assets/icons/FacebookIcon'
import { LanguageSwitcher } from '@/features/LanguageSwitcher'

interface FooterProps {
  locale: Locale
}

export function Footer({ locale }: FooterProps) {
  const { t: tNav } = useTranslation(locale, 'navigation')
  const { t: tFooter } = useTranslation(locale, 'footer')

  // Навігаційні пункти для першої колонки
  const column1Links = [
    { key: PageKeyEnum.FAQ, label: tNav('pages.faq') },
    { key: PageKeyEnum.BLOG, label: tNav('pages.blog') },
    { key: PageKeyEnum.CONTACT_US, label: tNav('pages.contactUs') },
  ]

  // Навігаційні пункти для другої колонки
  const column2Links = [
    { key: PageKeyEnum.SERVICES, label: tNav('pages.services') },
    { key: PageKeyEnum.TEAM, label: tNav('pages.team') },
    { key: PageKeyEnum.PRODUCTS, label: tNav('pages.products') },
  ]

  return (
    <footer className="relative bg-dark py-8">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-12 lg:gap-20">
          {/* Logo Section */}
          <div className="flex shrink-0 flex-col items-start justify-between gap-4">
            <Link href={getLocalizedUrl('/', locale)} className="block">
              <Image
                src="/logoWhite.svg"
                alt="Scarlett O'Hair Salon"
                width={50}
                height={40}
                className="h-[40px] w-[50px]"
              />
            </Link>
            <a
              href="https://starway.agency/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all duration-300 hover:[filter:drop-shadow(0_0_8px_#EDB541)]"
              aria-label={tFooter('starwayCredit')}
            >
              <StarwayIcon className="h-[18px] w-[72px] text-white transition-colors duration-300 hover:text-goldBase" />
            </a>
          </div>

          {/* Navigation Links */}
          <div className="flex gap-12 md:gap-16 lg:gap-20">
            {/* Column 1 */}
            <nav className="flex flex-col gap-2">
              {column1Links.map((link) => (
                <Link
                  key={link.key}
                  href={getLocalizedUrl(PAGES[link.key].url, locale)}
                  className="font-inter text-[14px] font-normal leading-normal text-white/70 transition-colors duration-300 hover:text-goldBase"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Column 2 */}
            <nav className="flex flex-col gap-2">
              {column2Links.map((link) => (
                <Link
                  key={link.key}
                  href={getLocalizedUrl(PAGES[link.key].url, locale)}
                  className="font-inter text-[14px] font-normal leading-normal text-white/70 transition-colors duration-300 hover:text-goldBase"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-2.5 md:gap-3">
            {/* Phone */}
            <a
              href={`tel:${tFooter('contact.phone')}`}
              className="flex items-center gap-3 font-inter text-[14px] font-normal leading-normal text-white/70 transition-colors duration-300 hover:text-goldBase"
            >
              <PhoneNumber className="h-[24px] w-[24px] shrink-0" />
              {tFooter('contact.phone')}
            </a>

            {/* Email */}
            <a
              href={`mailto:${tFooter('contact.email')}`}
              className="flex items-center gap-3 font-inter text-[14px] font-normal leading-normal text-white/70 transition-colors duration-300 hover:text-goldBase"
            >
              <MailIcon className="h-[24px] w-[24px] shrink-0" />
              {tFooter('contact.email')}
            </a>

            {/* Address */}
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(tFooter('contact.address'))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-inter text-[14px] font-normal leading-normal text-white/70 transition-colors duration-300 hover:text-goldBase"
            >
              <LocationIcon className="h-[24px] w-[24px] shrink-0" />
              {tFooter('contact.address')}
            </a>
          </div>

          {/* Social & Language */}
          <div className="flex shrink-0 flex-col items-start justify-between gap-4 md:items-end">
            {/* Social & Language Switcher */}
            <div className="flex items-center gap-3">
              {/* Instagram */}
              <a
                href="https://instagram.com/scarlettohairsalon"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 transition-colors duration-300 hover:text-goldBase"
                aria-label="Instagram"
              >
                <InstaIcon className="h-[24px] w-[24px]" />
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com/scarlettohairsalon"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 transition-colors duration-300 hover:text-goldBase"
                aria-label="Facebook"
              >
                <FacebookIcon className="h-[24px] w-[24px]" />
              </a>

              {/* Language Switcher */}
              <LanguageSwitcher currentLocale={locale} className="text-white" />
            </div>

            {/* Salon Policy */}
            <Link
              href={getLocalizedUrl(PAGES[PageKeyEnum.SALON_POLICY].url, locale)}
              className="font-inter text-[14px] font-normal leading-normal text-white/70 transition-colors duration-300 hover:text-goldBase"
            >
              {tNav('pages.salonPolicy')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
