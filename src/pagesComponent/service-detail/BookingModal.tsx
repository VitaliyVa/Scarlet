'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { CloseIcon } from '@/shared/assets/icons/CloseIcon'
import { PriceIcon } from '@/shared/assets/icons/PriceIcon'
import { HoursIcon } from '@/shared/assets/icons/HoursIcon'
import { Button } from '@/shared/ui/base'
import { type ServicePricing } from '@/shared/types/pricing'
import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'

interface BookingModalProps {
  locale: Locale
  open: boolean
  onOpenChange: (open: boolean) => void
  serviceName: string
  serviceDescription: string
  pricing: ServicePricing
}

export function BookingModal({
  locale,
  open,
  onOpenChange,
  serviceName,
  serviceDescription,
  pricing,
}: BookingModalProps) {
  const { t } = useTranslation(locale, 'services')

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0 && mins > 0) {
      return `${hours}hr ${mins}min`
    }
    if (hours > 0) {
      return `${hours}hr`
    }
    return `${mins}min`
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          data-radix-dialog-overlay
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        />
        <Dialog.Content
          data-radix-dialog-content
          className="fixed left-[50%] top-[50%] z-50 max-h-[80vh] w-[90vw] max-w-[600px] translate-x-[-50%] translate-y-[-50%] overflow-y-auto rounded-lg bg-white p-6 shadow-lg md:p-10"
        >
          {/* Close Button */}
          <Dialog.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 disabled:pointer-events-none">
            <CloseIcon className="h-6 w-6 text-dark" />
            <span className="sr-only">Close</span>
          </Dialog.Close>

          {/* Content */}
          <div className="flex flex-col gap-4">
            {/* Title */}
            <Dialog.Title className="font-radio-canada text-[24px] font-normal leading-normal text-dark md:text-[28px]">
              {serviceName}
            </Dialog.Title>

            {/* Description */}
            <Dialog.Description className="font-inter text-[14px] font-normal leading-normal text-dark md:text-[16px]">
              {serviceDescription}
            </Dialog.Description>

            {/* What's Included Section */}
            <div className="flex flex-col gap-4">
              <h3 className="font-radio-canada text-[18px] font-medium leading-normal text-dark md:text-[20px]">
                {t('pricing.whatsIncluded')}
              </h3>

              {/* Items List */}
              <div className="flex flex-col gap-3">
                {pricing.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 border-b border-dark pb-3"
                  >
                    <span className="flex-1 font-inter text-[14px] font-normal leading-normal text-dark md:text-[16px]">
                      {t(`pricing.items.${item.nameKey}`)}
                    </span>
                    <div className="flex flex-col items-end gap-0.5">
                      <span className="font-inter text-[16px] font-medium leading-normal text-dark md:text-[16px]">
                        ${item.price}
                      </span>
                      <span className="font-inter text-[18px] font-normal leading-normal text-dark">
                        {formatDuration(item.duration)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Price and Duration */}
            <div className="flex items-center justify-between pt-4">
              <div className="flex flex-col gap-[17px] w-[118px]">
                <div className="flex items-center gap-[10px]">
                  <PriceIcon className="h-[22px] w-[22px] text-dark" />
                  <span className="font-inter text-[18px] font-normal leading-normal text-dark">
                    ${pricing.totalPrice}
                  </span>
                </div>
                <div className="flex items-center gap-[10px]">
                  <HoursIcon className="h-[22px] w-[22px] text-dark" />
                  <span className="font-inter text-[18px] font-normal leading-normal text-dark">
                    {formatDuration(pricing.totalDuration)}
                  </span>
                </div>
              </div>

              {/* Book Now Button */}
              <Button
                variant="secondary"
                className="bg-white border border-dark rounded-[40px] px-[24px] py-[16px] w-[200px]"
              >
                <span className="font-radio-canada text-[16px] font-normal leading-normal text-dark text-center">
                  {t('pricing.bookNow')}
                </span>
              </Button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

