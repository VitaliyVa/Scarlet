export const siteDomain = process.env.NEXT_PUBLIC_SITE || ''

const companyName = 'Your Company'
export const siteConfig = {
  url: siteDomain,
  name: companyName,
  description: 'Modern Next.js template with TypeScript, Tailwind CSS, Biome, and FSD architecture',
  ogImage: `/og-image.png`,
  logo: `/logoBlack.svg`,
  contacts: {
    phone: '+1234567890',
    displayPhone: '+1 (234) 567-890',
    address: '123 Main Street, City',
    email: 'info@example.com',
  },
  social: {
    instagram: 'https://instagram.com/yourusername',
    facebook: 'https://facebook.com/yourusername',
  },
  links: {
    twitter: 'https://twitter.com/yourusername',
  },
  icons: {
    icon: `/Favicon.png`,
    apple: `/Favicon.png`,
  },
  publisher: {
    name: companyName,
    logo: `/logoBlac.svg`,
  },
  author: companyName,
  keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Template', 'Web Development'],
  locale: 'en_US',
  lang: 'en',
}

// --- Pages config ---
export interface SitePage {
  url: string
  labelKey: string // Ключ для перекладу замість жорсткого тексту
  showNavigation?: boolean
  showSiteMap?: boolean
}

export enum PageKeyEnum {
  HOME = 'HOME',
  SERVICES = 'SERVICES',
  TEAM = 'TEAM',
  FAQ = 'FAQ',
  PRODUCTS = 'PRODUCTS',
  BLOG = 'BLOG',
  CONTACT_US = 'CONTACT_US',
  SALON_POLICY = 'SALON_POLICY',
  THANK_YOU = 'THANK_YOU',
}

export enum ServiceSlugEnum {
  HIGHLIGHTS_PACKAGE = 'highlights-package',
  HAIRCUT_AND_STYLING = 'haircut-and-styling',
}

export type PageKey = keyof typeof PAGES

export const PAGES: Record<PageKeyEnum, SitePage> = {
  [PageKeyEnum.HOME]: {
    url: '/',
    labelKey: 'navigation:pages.home',
    showNavigation: true,
    showSiteMap: true,
  },
  [PageKeyEnum.SERVICES]: {
    url: '/services',
    labelKey: 'navigation:pages.services',
    showNavigation: true,
    showSiteMap: true,
  },
  [PageKeyEnum.TEAM]: { 
    url: '/team', 
    labelKey: 'navigation:pages.team', 
    showNavigation: true, 
    showSiteMap: true 
  },
  [PageKeyEnum.FAQ]: { 
    url: '/faq', 
    labelKey: 'navigation:pages.faq', 
    showNavigation: true, 
    showSiteMap: true 
  },
  [PageKeyEnum.PRODUCTS]: {
    url: '/products',
    labelKey: 'navigation:pages.products',
    showNavigation: true,
    showSiteMap: true,
  },
  [PageKeyEnum.BLOG]: { 
    url: '/blog', 
    labelKey: 'navigation:pages.blog', 
    showNavigation: true, 
    showSiteMap: true 
  },
  [PageKeyEnum.CONTACT_US]: {
    url: '/contact-us',
    labelKey: 'navigation:pages.contactUs',
    showNavigation: true,
    showSiteMap: true,
  },
  [PageKeyEnum.SALON_POLICY]: {
    url: '/salon-policy',
    labelKey: 'navigation:pages.salonPolicy',
    showNavigation: true,
    showSiteMap: true,
  },
  [PageKeyEnum.THANK_YOU]: {
    url: '/thank-you',
    labelKey: 'navigation:pages.thankYou',
    showNavigation: false,
    showSiteMap: false,
  },
}

export const SERVICE_PAGES: Record<string, SitePage> = {
  [ServiceSlugEnum.HIGHLIGHTS_PACKAGE]: {
    url: `/services/${ServiceSlugEnum.HIGHLIGHTS_PACKAGE}`,
    labelKey: 'navigation:services.highlightsPackage',
    showNavigation: false,
    showSiteMap: true,
  },
  [ServiceSlugEnum.HAIRCUT_AND_STYLING]: {
    url: `/services/${ServiceSlugEnum.HAIRCUT_AND_STYLING}`,
    labelKey: 'navigation:services.haircutAndStyling',
    showNavigation: false,
    showSiteMap: true,
  },
}

export const getNavigationPages = () => Object.values(PAGES).filter((p) => p.showNavigation)
export const getSitemapPages = () => Object.values(PAGES).filter((p) => p.showSiteMap)
export const getPage = (key: PageKeyEnum) => PAGES[key]

// Helper для додавання локалі до URL
export const getLocalizedUrl = (url: string, locale: string) => {
  if (url.startsWith('/') && !url.startsWith(`/${locale}`)) {
    return `/${locale}${url}`
  }
  return url
}
