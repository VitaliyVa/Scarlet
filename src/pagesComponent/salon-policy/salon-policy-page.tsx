import { type Locale } from '@/shared/config/i18n'
import { useServerTranslation } from '@/shared/lib/i18n'
import { Main } from '@/shared/ui/base'
import { SalonPolicySection } from './SalonPolicySection'
import { VerticalLines } from '../home/VerticalLines'

interface SalonPolicyPageProps {
  locale: Locale
}

export async function SalonPolicyPage({ locale }: SalonPolicyPageProps) {
  const { t } = await useServerTranslation(locale, 'salon-policy')

  // Завантажуємо всі переклади
  const translations = {
    title: t('title'),
    intro: {
      title: t('intro.title'),
      text: t('intro.text'),
    },
    pricingAndFees: {
      title: t('pricingAndFees.title'),
      text: t('pricingAndFees.text'),
    },
    consultation: {
      title: t('consultation.title'),
      text: t('consultation.text'),
    },
    bookingPolicy: {
      title: t('bookingPolicy.title'),
      text: t('bookingPolicy.text'),
    },
    cancellationPolicy: {
      title: t('cancellationPolicy.title'),
      subtitle: t('cancellationPolicy.subtitle'),
      text: t('cancellationPolicy.text'),
      charges: [
        {
          notice: t('cancellationPolicy.charges.0.notice'),
          charge: t('cancellationPolicy.charges.0.charge'),
        },
        {
          notice: t('cancellationPolicy.charges.1.notice'),
          charge: t('cancellationPolicy.charges.1.charge'),
        },
        {
          notice: t('cancellationPolicy.charges.2.notice'),
          charge: t('cancellationPolicy.charges.2.charge'),
        },
        {
          notice: t('cancellationPolicy.charges.3.notice'),
          charge: t('cancellationPolicy.charges.3.charge'),
        },
      ],
      footer: t('cancellationPolicy.footer'),
    },
    confirmationOfAppointment: {
      title: t('confirmationOfAppointment.title'),
      text: t('confirmationOfAppointment.text'),
    },
    paymentMethods: {
      title: t('paymentMethods.title'),
      text: t('paymentMethods.text'),
    },
    arriveOnTime: {
      title: t('arriveOnTime.title'),
      text: t('arriveOnTime.text'),
    },
    arriveAlone: {
      title: t('arriveAlone.title'),
      text: t('arriveAlone.text'),
    },
    childPolicy: {
      title: t('childPolicy.title'),
      text: t('childPolicy.text'),
    },
    clientConcerns: {
      title: t('clientConcerns.title'),
      text: t('clientConcerns.text'),
    },
    photoVideo: {
      title: t('photoVideo.title'),
      text: t('photoVideo.text'),
    },
    zeroTolerance: {
      title: t('zeroTolerance.title'),
      text: t('zeroTolerance.text'),
      footer: t('zeroTolerance.footer'),
    },
  }

  return (
    <Main>
      <VerticalLines />
      <SalonPolicySection locale={locale} translations={translations} />
    </Main>
  )
}
