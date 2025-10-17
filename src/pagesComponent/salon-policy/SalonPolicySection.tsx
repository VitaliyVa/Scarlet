import { Section } from '@/shared/ui/base'
import Link from 'next/link'
import { type Locale } from '@/shared/config/i18n'
import { getLocalizedUrl } from '@/shared/config/site'

interface SalonPolicySectionProps {
  locale: Locale
  translations: {
    title: string
    intro: { title: string; text: string }
    pricingAndFees: { title: string; text: string }
    consultation: { title: string; text: string }
    bookingPolicy: { title: string; text: string }
    cancellationPolicy: {
      title: string
      subtitle: string
      text: string
      charges: Array<{ notice: string; charge: string }>
      footer: string
    }
    confirmationOfAppointment: { title: string; text: string }
    paymentMethods: { title: string; text: string }
    arriveOnTime: { title: string; text: string }
    arriveAlone: { title: string; text: string }
    childPolicy: { title: string; text: string }
    clientConcerns: { title: string; text: string }
    photoVideo: { title: string; text: string }
    zeroTolerance: { title: string; text: string; footer: string }
  }
}

export function SalonPolicySection({
  locale,
  translations: t,
}: SalonPolicySectionProps) {
  const servicesUrl = getLocalizedUrl('/services', locale)
  const contactUrl = getLocalizedUrl('/contact-us', locale)

  // Helper to render text with links highlighted
  const renderTextWithLinks = (text: string) => {
    const parts = text.split(
      /(Services|Booking Platform|Cancelation Policy|phone\/email)/gi
    )

    return parts.map((part, index) => {
      const lowerPart = part.toLowerCase()

      if (lowerPart === 'services') {
        return (
          <Link
            key={index}
            href={servicesUrl}
            className="text-goldBase transition-colors hover:text-gold"
          >
            {part}
          </Link>
        )
      }

      if (
        lowerPart === 'booking platform' ||
        lowerPart === 'cancelation policy' ||
        lowerPart === 'phone/email'
      ) {
        return (
          <span key={index} className="text-goldBase">
            {part}
          </span>
        )
      }

      return part
    })
  }

  return (
    <Section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[800px] flex-col gap-10 lg:gap-[100px]">
          {/* Main Title */}
          <h1 className="text-center font-['Radio_Canada'] text-[40px] font-normal leading-normal text-dark md:text-[50px] lg:text-[60px]">
            {t.title}
          </h1>

          {/* Intro Section */}
          <div className="flex flex-col gap-6">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.intro.title}
            </h2>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.intro.text}
            </p>
          </div>

          {/* Pricing and Fees */}
          <div className="flex flex-col gap-6">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.pricingAndFees.title}
            </h2>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {renderTextWithLinks(t.pricingAndFees.text)}
            </p>
          </div>

          {/* Consultation */}
          <div className="flex flex-col gap-6">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.consultation.title}
            </h2>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.consultation.text}
            </p>
          </div>

          {/* Booking Policy */}
          <div className="flex flex-col gap-6">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.bookingPolicy.title}
            </h2>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {renderTextWithLinks(t.bookingPolicy.text)}
            </p>
          </div>

          {/* Cancellation Policy */}
          <div className="flex flex-col items-end gap-6">
            <h2 className="w-full text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.cancellationPolicy.title}
            </h2>
            <p className="w-full text-left font-['Radio_Canada'] text-[16px] font-medium leading-normal text-dark md:text-[18px]">
              {t.cancellationPolicy.subtitle}
            </p>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {renderTextWithLinks(t.cancellationPolicy.text)}
            </p>

            {/* Charges Table */}
            <div className="flex w-full max-w-[660px] flex-col gap-7">
              {t.cancellationPolicy.charges.map((charge, index) => (
                <div
                  key={index}
                  className="flex w-full flex-col gap-4 md:flex-row md:gap-[60px]"
                >
                  <p className="w-full font-['Inter'] text-[16px] font-semibold leading-normal text-dark md:w-[210px] md:text-[18px]">
                    {charge.notice}
                  </p>
                  <p className="flex-1 font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
                    {charge.charge}
                  </p>
                </div>
              ))}
            </div>

            <p className="w-full text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.cancellationPolicy.footer}
            </p>
          </div>

          {/* Confirmation of Appointment */}
          <div className="flex flex-col gap-5">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.confirmationOfAppointment.title}
            </h2>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {renderTextWithLinks(t.confirmationOfAppointment.text)}
            </p>
          </div>

          {/* Payment Methods */}
          <div className="flex flex-col gap-6">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.paymentMethods.title}
            </h2>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.paymentMethods.text}
            </p>
          </div>

          {/* Arrive on Time */}
          <div className="flex flex-col gap-5">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.arriveOnTime.title}
            </h2>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.arriveOnTime.text}
            </p>
          </div>

          {/* Arrive Alone */}
          <div className="flex flex-col gap-6">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.arriveAlone.title}
            </h2>
            <p className="text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.arriveAlone.text}
            </p>
          </div>

          {/* Child Policy */}
          <div className="flex flex-col gap-6">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.childPolicy.title}
            </h2>
            <p className="text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.childPolicy.text}
            </p>
          </div>

          {/* Client Concerns */}
          <div className="flex flex-col gap-6">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.clientConcerns.title}
            </h2>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.clientConcerns.text}
            </p>
          </div>

          {/* Photo & Video */}
          <div className="flex flex-col gap-6">
            <h2 className="text-center font-['Radio_Canada'] text-[24px] font-normal capitalize leading-normal text-dark md:text-[28px]">
              {t.photoVideo.title}
            </h2>
            <p className="text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.photoVideo.text}
            </p>
          </div>

          {/* Zero Tolerance */}
          <div className="flex flex-col items-center gap-6">
            <h2 className="w-full text-center font-['Radio_Canada'] text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {t.zeroTolerance.title}
            </h2>
            <p className="whitespace-pre-line text-center font-['Inter'] text-[16px] font-normal leading-normal text-dark md:text-[18px]">
              {t.zeroTolerance.text}
            </p>
            <p className="w-full text-center font-['Radio_Canada'] text-[16px] font-semibold leading-normal text-dark md:text-[18px]">
              {t.zeroTolerance.footer}
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

