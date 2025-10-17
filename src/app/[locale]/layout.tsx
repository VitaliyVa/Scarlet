import '../globals.css'
import '@/shared/ui/base/DatePicker/datepicker.css'
import { siteConfig } from '@/shared/config/site'
import { Footer, Header } from '@/widgets'
import { ViewTransitions } from 'next-view-transitions'
import { Radio_Canada, Inter, Geologica } from 'next/font/google'
import { Metadata } from 'next'
import { getValidLocale, i18nConfig, type Locale } from '@/shared/config/i18n'

const radioCanada = Radio_Canada({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-radio-canada',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600'],
  display: 'swap',
  variable: '--font-inter',
})

const geologica = Geologica({
  subsets: ['latin'],
  weight: ['300'],
  display: 'swap',
  variable: '--font-geologica',
})

// Icons metadata (статичні, без локалізації)
export const metadata: Metadata = {
  icons: {
    icon: siteConfig.icons.icon,
    apple: siteConfig.icons.apple,
  },
  metadataBase: new URL(siteConfig.url || 'http://localhost:3000'),
};

// Генеруємо статичні параметри для всіх локалей
export async function generateStaticParams() {
  return i18nConfig.locales.map((locale) => ({ locale }))
}

interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale: localeParam } = await params
  const locale = getValidLocale(localeParam)
  
  return (
    <ViewTransitions>
      <html lang={locale}>
        <body className={`${radioCanada.variable} ${inter.variable} ${geologica.variable} font-inter`}>
          <div id="root">
            <Header locale={locale} />
            {children}
            <Footer locale={locale} />
          </div>
        </body>
      </html>
    </ViewTransitions>
  )
}

