import { siteConfig } from '@/shared/config/site'

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.publisher.name,
    url: siteConfig.url,
    logo: siteConfig.logo,
    sameAs: [siteConfig.links.twitter],
  }
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
  }
}

export function generateArticleSchema(article: {
  title: string
  description: string
  author?: string
  publishedDate: string
  image: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    author: {
      '@type': 'Person',
      name: article.author || siteConfig.author,
    },
    datePublished: article.publishedDate,
    image: article.image,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.publisher.name,
      logo: {
        '@type': 'ImageObject',
        url: siteConfig.logo,
      },
    },
  }
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function generateTutorialSchema(tutorial: {
  title: string
  description: string
  steps: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedTime: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: tutorial.title,
    description: tutorial.description,
    totalTime: tutorial.estimatedTime,
    difficulty: tutorial.difficulty,
    step: tutorial.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text: step,
    })),
  }
}
