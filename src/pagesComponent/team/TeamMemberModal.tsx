'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { CloseIcon } from '@/shared/assets/icons/CloseIcon'
import Image from 'next/image'
import { type TeamMember } from '@/shared/types/team'
import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'

interface TeamMemberModalProps {
  locale: Locale
  open: boolean
  onOpenChange: (open: boolean) => void
  member: TeamMember | null
}

export function TeamMemberModal({
  locale,
  open,
  onOpenChange,
  member,
}: TeamMemberModalProps) {
  const { t } = useTranslation(locale, 'team')

  if (!member) return null

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          data-radix-dialog-overlay
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        />
        <Dialog.Content
          data-radix-dialog-content
          className="fixed left-[50%] top-[50%] z-50 max-h-[80vh] w-[90vw] max-w-[900px] translate-x-[-50%] translate-y-[-50%] overflow-y-auto rounded-lg bg-white p-6 shadow-lg md:p-10"
        >
          

          {/* Content */}
          <div className="flex flex-col gap-8 md:flex-row md:gap-10">
            {/* Left Column - Image */}
            <div className="relative h-[300px] w-full shrink-0 overflow-hidden rounded-lg md:h-[400px] md:w-[262px]">
              <Image
                src={member.image}
                alt={t(`members.${member.nameKey}`)}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 262px"
              />
            </div>

            {/* Right Column - Text Content */}
            <div className="flex flex-1 flex-col gap-[14px]">
              {/* Title and Position */}
              <div className="flex flex-col">
                <Dialog.Title className="font-radio-canada text-[28px] font-semibold leading-normal text-dark">
                  {t(`members.${member.nameKey}`)}
                </Dialog.Title>
                <p className="font-radio-canada mb-[4px] text-[18px] font-medium leading-normal text-dark md:text-[20px]">
                  {t(`members.${member.positionKey}`)}
                </p>
              </div>

              {/* Subtitle */}
              {member.subtitleKey && (
                <p className="font-radio-canada text-[16px] font-medium leading-normal text-dark">
                  {t(`members.${member.subtitleKey}`)}
                </p>
              )}

              {/* Description */}
              <Dialog.Description className="font-inter text-[14px] font-normal leading-normal text-dark md:text-[16px]">
                {t(`members.${member.descriptionKey}`)}
              </Dialog.Description>

              {/* Specialties */}
              {member.specialtiesKey && (
                  <p className="font-radio-canada text-[14px] font-medium leading-normal text-dark md:text-[18px]">
                    <span className="font-bold">Specialties: </span>{t(`members.${member.specialtiesKey}`)}
                  </p>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

