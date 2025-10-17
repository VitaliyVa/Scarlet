import acceptLanguage from 'accept-language'
import { NextRequest, NextResponse } from 'next/server'
import { i18nConfig } from './shared/config/i18n'

acceptLanguage.languages(i18nConfig.locales as unknown as string[])

export const config = {
  // Виключаємо: API, статику Next.js, зображення, sitemap.xml, robots.txt
  matcher: ['/((?!api|_next/static|_next/image|assets|favicon.ico|sw.js|sitemap.xml|robots.txt|Favicon.png|logoBlack.svg|logoWhite.svg|og-image.png).*)'],
}

const cookieName = 'i18next'

export function middleware(req: NextRequest) {
  let lng: string | undefined | null
  
  // Перевіряємо cookie
  if (req.cookies.has(cookieName)) {
    lng = acceptLanguage.get(req.cookies.get(cookieName)?.value)
  }
  
  // Перевіряємо Accept-Language header
  if (!lng) {
    lng = acceptLanguage.get(req.headers.get('Accept-Language'))
  }
  
  // Fallback до дефолтної мови
  if (!lng) {
    lng = i18nConfig.defaultLocale
  }

  // Редірект якщо немає локалі в URL
  if (
    !i18nConfig.locales.some(loc => 
      req.nextUrl.pathname.startsWith(`/${loc}`) ||
      req.nextUrl.pathname === `/${loc}`
    )
  ) {
    return NextResponse.redirect(
      new URL(`/${lng}${req.nextUrl.pathname}`, req.url)
    )
  }

  // Оновлюємо cookie якщо потрібно
  if (req.headers.has('referer')) {
    const refererUrl = new URL(req.headers.get('referer') || '')
    const lngInReferer = i18nConfig.locales.find((l) =>
      refererUrl.pathname.startsWith(`/${l}`)
    )
    const response = NextResponse.next()
    if (lngInReferer) {
      response.cookies.set(cookieName, lngInReferer)
    }
    return response
  }

  return NextResponse.next()
}

