import { siteConfig } from './site'

export const defaultMetadata = {
  title: {
    default: siteConfig.name,
    template: `%s`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.links.twitter,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
    },
  },
}

export const generateAppMetadata = (props: {
  title?: string
  description?: string
  image?: string
  noIndex?: boolean
  canonical?: string
}) => {
  const { title, description, image, noIndex = false, canonical } = props

  return {
    title: title
      ? defaultMetadata.title.template.replace('%s', title)
      : defaultMetadata.title.default,
    description: description || defaultMetadata.description,
    icons: siteConfig.icons,
    openGraph: {
      ...defaultMetadata.openGraph,
      title: title || defaultMetadata.title.default,
      description: description || defaultMetadata.description,
      images: image
        ? [{ url: image, width: 1200, height: 630, alt: title }]
        : defaultMetadata.openGraph.images,
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: title || defaultMetadata.title.default,
      description: description || defaultMetadata.description,
      images: image ? [image] : defaultMetadata.twitter.images,
    },
    robots: {
      ...defaultMetadata.robots,
      index: !noIndex,
      follow: !noIndex,
    },
    alternates: canonical ? { canonical } : undefined,
  }
}

// Для сторінок:
export const HomeMetadata = generateAppMetadata({
  title: 'Home',
  description: 'Home page',
})

export const ServicesMetadata = generateAppMetadata({
  title: 'Services',
  description: 'Explore our professional hair salon services and treatments.',
})

export const ServicesHighlightsPackageMetadata = generateAppMetadata({
  title: 'Highlights Package',
  description: 'Professional highlights package service for beautiful hair color.',
})

export const ServicesHaircutAndStylingMetadata = generateAppMetadata({
  title: 'Haircut and Styling',
  description: 'Expert haircut and styling services tailored to your style.',
})

export const TeamMetadata = generateAppMetadata({
  title: 'Our Team',
  description: 'Meet our professional team of hair stylists and experts.',
})

export const FaqMetadata = generateAppMetadata({
  title: 'FAQ',
  description: 'Frequently asked questions about our salon services.',
})

export const ProductsMetadata = generateAppMetadata({
  title: 'Products',
  description: 'Premium hair care products for professional results.',
})

export const BlogMetadata = generateAppMetadata({
  title: 'Blog',
  description: 'Latest hair care tips, trends, and advice from our experts.',
})

export const generatePostMetadata = (title: string, description: string) =>
  generateAppMetadata({
    title,
    description,
  })

export const ContactUsMetadata = generateAppMetadata({
  title: 'Contact Us',
  description: 'Get in touch with us for appointments and inquiries.',
})

export const SalonPolicyMetadata = generateAppMetadata({
  title: 'Salon Policy',
  description: 'Our salon policies, terms, and conditions.',
})

export const AboutUsMetadata = generateAppMetadata({
  title: 'About Us',
  description: 'Learn more about our company, mission, and team.',
})

export const ContactMetadata = generateAppMetadata({
  title: 'Contact',
  description: 'Get in touch with us for any questions or support.',
})
