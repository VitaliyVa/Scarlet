import { Main } from '@/shared/ui/base'
import { type Locale } from '@/shared/config/i18n'
import { useServerTranslation } from '@/shared/lib/i18n'
import { HeroContactSection } from './HeroContactSection'
import { ContactSection, ConsultationSection, VerticalLines } from '../home'

interface ContactUsPageProps {
  locale: Locale
}

export async function ContactUsPage({ locale }: ContactUsPageProps) {
  const { t } = await useServerTranslation(locale, 'contact-us')

  return (
    <Main className="min-h-screen">
      <VerticalLines />
      {/* Hero Section */}
      <HeroContactSection
        title={t('hero.title')}
        description={t('hero.description')}
        ctaButton={t('hero.ctaButton')}
      />

      {/* Contact & Location Section */}
      <ContactSection locale={locale} />

      {/* Consultation Section */}
      <ConsultationSection locale={locale} />
    </Main>
  )
}
