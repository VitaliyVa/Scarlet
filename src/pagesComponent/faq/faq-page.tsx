import { Main } from '@/shared/ui/base'
import { type Locale } from '@/shared/config/i18n'
import { FAQSection } from './FAQSection'
import { ConsultationSection } from '../home/ConsultationSection'
import { VerticalLines } from '../home/VerticalLines'

interface FAQPageProps {
  locale: Locale
}

export async function FAQPage({ locale }: FAQPageProps) {
  return (
    <Main className="min-h-screen">
      <VerticalLines />
      {/* FAQ Section */}
      <FAQSection locale={locale} />

      {/* Consultation Section */}
      <ConsultationSection locale={locale} />
    </Main>
  )
}
