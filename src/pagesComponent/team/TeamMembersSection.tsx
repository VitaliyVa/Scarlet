'use client'

import { Section } from '@/shared/ui/base'
import { Arrow } from '@/shared/assets/icons/Arrow'
import Image from 'next/image'
import { useState } from 'react'
import { type TeamMember } from '@/shared/types/team'
import { teamMembersData } from './teamData'
import { TeamMemberModal } from './TeamMemberModal'
import { useTranslation } from '@/shared/lib/i18n/client'
import { type Locale } from '@/shared/config/i18n'

interface TeamMembersSectionProps {
  locale: Locale
}

interface TeamMemberCardProps {
  member: TeamMember
  onClick: () => void
  name: string
  position: string
}

function TeamMemberCard({ member, onClick, name, position }: TeamMemberCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative h-[360px] w-full overflow-hidden rounded-lg transition-transform duration-300 hover:scale-[1.02] md:w-[288px]"
    >
      {/* Image */}
      <div className="relative h-[432px] w-full">
        <Image
          src={member.image}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 288px"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 h-[116px] w-full bg-gradient-to-b from-transparent to-[rgba(5,5,5,0.9)]" />

      {/* Text Content */}
      <div className="absolute bottom-[14px] left-[14px] flex w-[calc(100%-28px)] items-center gap-[14px]">
        <div className="flex flex-1 flex-col items-start text-left text-white">
          <p className="font-radio-canada text-[20px] font-semibold leading-normal text-white md:text-[24px]">
            {name}
          </p>
          <p className="font-radio-canada text-[16px] font-medium leading-normal text-white md:text-[18px]">
            {position}
          </p>
        </div>

        {/* Arrow Icon */}
        <div className="flex h-[24px] w-[24px] shrink-0 -rotate-90 items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
          <Arrow className="h-full w-full text-white" />
        </div>
      </div>
    </button>
  )
}

export function TeamMembersSection({ locale }: TeamMembersSectionProps) {
  const { t } = useTranslation(locale, 'team')
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleCardClick = (member: TeamMember) => {
    setSelectedMember(member)
    setIsModalOpen(true)
  }

  return (
    <>
      <Section className="bg-white py-[30px] md:py-[40px] lg:py-[60px]">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-center gap-4">
            {teamMembersData.map((member) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                onClick={() => handleCardClick(member)}
                name={t(`members.${member.nameKey}`)}
                position={t(`members.${member.positionKey}`)}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Team Member Modal */}
      <TeamMemberModal
        locale={locale}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        member={selectedMember}
      />
    </>
  )
}

