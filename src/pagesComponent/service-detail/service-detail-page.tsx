import { Main } from '@/shared/ui/base'
import { type Locale } from '@/shared/config/i18n'
import { type Service } from '@/shared/types/services'
import { ServiceDetailHero } from './ServiceDetailHero'
import { ServicePricingSection } from './ServicePricingSection'
import { getPricingBySlug } from './pricingData'
import { useServerTranslation } from '@/shared/lib/i18n'
import { GallerySection } from '../home/GallerySection'
import { ContactSection } from '../home/ContactSection'
import { ReviewsSection } from '../home/ReviewsSection'
import { ConsultationSection } from '../home/ConsultationSection'

interface ServiceDetailPageProps {
  locale: Locale
  service: Service
}

export async function ServiceDetailPage({ locale, service }: ServiceDetailPageProps) {
  const { t } = await useServerTranslation(locale, 'services')
  const pricing = getPricingBySlug(service.slug || '')

  return (
    <Main className="min-h-screen">
      <ServiceDetailHero
        locale={locale}
        service={service}
        categoryName={t(`categories.${service.category}`)}
        serviceName={t(`services.${service.nameKey}`)}
        serviceDescription={t(`services.${service.descriptionKey}`)}
      />
      
      {pricing && (
        <ServicePricingSection
          locale={locale}
          serviceName={t(`services.${service.nameKey}`)}
          serviceDescription={t(`services.${service.descriptionKey}`)}
          pricing={pricing}
          serviceImage={service.image}
        />
      )}
      {/* Reviews Section */}
      <ReviewsSection locale={locale} />

      {/* Gallery Section */}
      <GallerySection locale={locale} />

      {/* Contact Section */}
      <ContactSection locale={locale} />

      {/* Consultation Section */}
      <ConsultationSection locale={locale} />
    </Main>
  )
}

