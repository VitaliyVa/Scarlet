import { Main } from '@/shared/ui/base'
import { type Locale } from '@/shared/config/i18n'
import { useServerTranslation } from '@/shared/lib/i18n'
import { HeroProductsSection } from './HeroProductsSection'
import { ProductsListSection } from './ProductsListSection'
import { ConsultationSection, ContactSection, VerticalLines } from '../home'

interface ProductsPageProps {
  locale: Locale
}

export async function ProductsPage({ locale }: ProductsPageProps) {
  const { t } = await useServerTranslation(locale, 'products')

  return (
    <Main className="min-h-screen">
      <VerticalLines />
      {/* Hero Section */}
      <HeroProductsSection
        title={t('hero.title')}
        description={t('hero.description')}
        ctaButton={t('hero.ctaButton')}
      />

      {/* Products List Section */}
      <ProductsListSection locale={locale} />

      <ConsultationSection locale={locale} />
      
    </Main>
  )
}
